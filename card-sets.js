const cardSets = (() => {
    const picker = document.getElementById('select_card_set');
    const modal = document.getElementById('modal_card_set');
    const input = document.getElementById('card_set_name');
    const translate = text => window.__atoI18N.tr(text);
    const nameKey = name => name.normalize('NFC').toLowerCase();
    const count = cards => Object.keys(cards).filter(id => id.trim()).length;
    const label = entry => entry.name + ' (' + entry.count + ')';
    let current;
    let mode;
    let dirty = false;
    let writing;
    let busy = false;
    let importing = false;
    let conflict = false;
    const pendingImages = new Map();

    function transaction(action) {
        return db.transaction('rw', db.sets, db.setData, db.setSprites, db.preferences, action);
    }

    async function create(name, data, images) {
        const id = await db.sets.add({name, nameKey: nameKey(name), count: count(data.cards), revision: 0});
        await db.setData.add({...data, id});
        await db.setSprites.bulkAdd(images.map(({name, blob}) => ({setId: id, name, blob})));
        return id;
    }

    async function initialize() {
        db.version(2).stores({
            sets: '++id,&nameKey', setData: 'id', setSprites: '[setId+name],setId', preferences: 'key'
        });
        return db.transaction('rw', db.sets, db.setData, db.setSprites, db.preferences, db.sprites, async () => {
            const saved = await db.preferences.get('activeSet');
            if (saved) return saved.id;
            const data = {
                cards: JSON.parse(localStorage.getItem('customCards') || '{}'),
                locks: JSON.parse(localStorage.getItem('medsLocks') || '{}'),
                selected: localStorage.getItem('currentCardID')
            };
            const images = await db.sprites.where('type').equals('card').toArray();
            const id = await create(translate('Default set'), data, images);
            await db.preferences.add({key: 'activeSet', id});
            return id;
        });
    }

    async function read(id) {
        const entry = await db.sets.get(id);
        const data = await db.setData.get(id);
        if (!entry || !data) throw new Error('Card set unavailable');
        const images = await db.setSprites.where('setId').equals(id).toArray();
        return {entry, data, images};
    }

    function status(icon, message) {
        const text = translate(message);
        $('#card_set_status').attr({class: 'bi ' + icon, title: text, 'aria-label': text});
    }

    function warn(message, retry = false) {
        $('#card_set_error').toggleClass('d-none', !message).find('span').text(message ? translate(message) : '');
        $('#btn_retry_set').prop('hidden', !retry);
    }

    function lock(value) {
        busy = value;
        $('#nav-card, #modal_new_card .modal-content, #modal_sprite_library .modal-content').prop('inert', value);
        $('#card_set_bar :input, #card_set_form :input, #select_language').prop('disabled', value);
        $('#btn_delete_set').prop('disabled', value || picker.options.length < 2);
    }

    async function checkRevision() {
        const stored = await db.sets.get(current.id);
        if (!stored || stored.revision !== current.revision) {
            conflict = true;
            throw new Error('Card set changed in another tab');
        }
    }

    async function writeChanges() {
        status('bi-hourglass-split', 'Saving card set');
        try {
            while (dirty) {
                dirty = false;
                const images = new Map(pendingImages);
                const next = {...current, count: count(customCards), revision: current.revision + 1};
                await transaction(async () => {
                    await checkRevision();
                    await db.setData.put({id: next.id, cards: customCards, locks: medsLocks, selected: cardObj.ID});
                    if (images.size) await db.setSprites.bulkPut(Array.from(images, ([name, blob]) => ({setId: next.id, name, blob})));
                    await db.sets.put(next);
                });
                current = next;
                for (const [name, blob] of images) {
                    if (pendingImages.get(name) === blob) pendingImages.delete(name);
                }
                const option = picker.querySelector('[value="' + next.id + '"]');
                if (option) option.text = label(next);
            }
            warn('');
            status('bi-check2-circle text-success', 'Saved in this browser');
            return true;
        } catch (error) {
            dirty = true;
            console.error(error);
            status('bi-exclamation-triangle text-danger', 'Card set not saved');
            warn(conflict ? 'This set changed in another tab. Export your edits before reloading.' : 'Save failed. Keep this page open and export your edits.', !conflict);
            return false;
        } finally {
            writing = null;
        }
    }

    function save(name, blob) {
        if (!current) return;
        if (blob) pendingImages.set(name, blob);
        dirty = true;
        if (!importing && !writing && !conflict) writing = writeChanges();
        return writing;
    }

    function feedback(message) {
        input.classList.toggle('is-invalid', !!message);
        $('#card_set_feedback').text(message ? translate(message) : '');
    }

    function showDialog(action) {
        mode = action;
        feedback('');
        const actions = {
            new: ['New card set', 'Create and switch', 'Start empty. Your current set stays saved in this browser.'],
            rename: ['Manage card set', 'Rename set', 'Card sets are saved in this browser. Export each set for backup.'],
            copy: ['Duplicate set', 'Copy and switch', 'Cards and custom images are copied. Changes stay separate.'],
            delete: ['Delete set', 'Delete set', 'This permanently deletes its cards and images. Type the set name to confirm.']
        };
        const [title, submit, hint] = actions[action];
        $('#card_set_title').text(translate(title) + (action === 'delete' ? ' · ' + current.name : ''));
        $('#card_set_hint').text(translate(hint)).toggleClass('text-warning', action === 'delete');
        $('#btn_save_set').text(translate(submit)).toggleClass('btn-danger', action === 'delete').toggleClass('btn-primary', action !== 'delete');
        $('#btn_delete_set, #btn_copy_set').prop('hidden', action !== 'rename');
        input.value = action === 'rename' ? current.name : '';
        bootstrap.Modal.getOrCreateInstance(modal).show();
        input.focus();
        input.select();
    }

    async function change(action, target) {
        const name = input.value.trim();
        if (busy) return;
        if (current) picker.value = current.id;
        if (action === 'delete' && name !== current.name) return feedback('Enter the exact set name.');
        if (['new', 'rename', 'copy'].includes(action) && !name) return feedback('Enter a set name.');
        lock(true);
        try {
            if ((writing && !await writing) || dirty) return;
            status('bi-hourglass-split', 'Loading card set');
            const result = await transaction(async () => {
                let id = target;
                if (action !== 'switch') await checkRevision();
                if (action === 'rename') {
                    id = current.id;
                    await db.sets.update(id, {name, nameKey: nameKey(name), revision: current.revision + 1});
                } else if (action === 'new') {
                    id = await create(name, {cards: {}, locks: {}, selected: ''}, []);
                } else if (action === 'copy') {
                    const source = await read(current.id);
                    id = await create(name, source.data, source.images);
                } else if (action === 'delete' || action === 'clear') {
                    id = current.id;
                    await db.setSprites.where('setId').equals(id).delete();
                    if (action === 'delete') {
                        await db.sets.delete(id);
                        await db.setData.delete(id);
                        const next = await db.sets.toCollection().first();
                        if (!next) throw new Error('Cannot delete the last card set');
                        id = next.id;
                    } else {
                        await db.setData.put({id, cards: {}, locks: {}, selected: ''});
                        await db.sets.update(id, {count: 0, revision: current.revision + 1});
                    }
                }
                const sets = await db.sets.toArray();
                const state = action === 'rename' ? null : await read(id);
                await db.preferences.put({key: 'activeSet', id});
                return {id, sets, state};
            });
            if (result.state) {
                current = null;
                await loadCardSet(result.state.data, result.state.images);
            }
            current = result.sets.find(entry => entry.id === result.id);
            conflict = false;
            picker.replaceChildren(...result.sets.map(entry => new Option(label(entry), entry.id)));
            picker.value = current.id;
            picker.title = current.name;
            bootstrap.Modal.getInstance(modal)?.hide();
            status('bi-check2-circle text-success', 'Saved in this browser');
            warn('');
        } catch (error) {
            if (error.name === 'ConstraintError') {
                feedback('A set with that name already exists.');
                status('bi-check2-circle text-success', 'Saved in this browser');
            } else {
                console.error(error);
                status('bi-exclamation-triangle text-danger', 'Card set not saved');
                warn(conflict ? 'This set changed in another tab. Export your edits before reloading.' : 'Cannot open this card set. Check browser storage and reload.');
            }
        } finally {
            if (current) lock(false);
        }
    }

    async function start() {
        picker.addEventListener('change', () => change('switch', Number(picker.value)));
        $('#btn_new_set').on('click', () => showDialog('new'));
        $('#btn_manage_set').on('click', () => showDialog('rename'));
        $('#btn_copy_set').on('click', () => showDialog('copy'));
        $('#btn_delete_set').on('click', () => showDialog('delete'));
        $('#btn_retry_set').on('click', () => save());
        $(modal).on('shown.bs.modal', () => input.focus());
        input.addEventListener('input', () => feedback(''));
        $('#card_set_form').on('submit', event => {
            event.preventDefault();
            change(mode);
        });
        window.addEventListener('beforeunload', event => {
            if (!dirty && !writing && !importing) return;
            event.preventDefault();
            event.returnValue = true;
        });
        try {
            await change('switch', await initialize());
        } catch (error) {
            console.error(error);
            warn('Cannot open this card set. Check browser storage and reload.');
        }
        return !!current;
    }

    async function importFiles(action) {
        if (busy) return;
        lock(true);
        try {
            if ((writing && !await writing) || dirty) return;
            importing = true;
            await action();
        } finally {
            if (importing && dirty && !conflict) {
                writing = writeChanges();
                await writing;
            }
            importing = false;
            lock(false);
        }
    }

    function exportName() {
        return 'customCards-' + current.name.replace(/[<>:"/\\|?*\x00-\x1f]/g, '_') + '.zip';
    }

    return {start, save, importFiles, exportName, clear: () => change('clear')};
})();
