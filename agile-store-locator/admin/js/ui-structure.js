(function ($) {
  'use strict';
  // Template 0 only. Persist through the existing list/infobox template API.
  var definitions = {
    title: ['Store Title', 'type'], image: ['Image / Logo', 'image'],
    address: ['Address', 'pin'], email: ['Email', 'mail'], phone: ['Phone', 'phone'],
    status: ['Opening Hours', 'store'], hours: ['Opening Hours', 'clock'],
    categories: ['Categories', 'tag'], description: ['Description', 'left'],
    distance: ['Distance', 'map'], social: ['Social Icons', 'share'],
    directions: ['Directions Button', 'nav'], website: ['Website Button', 'globe'],
    zoom: ['Zoom Button', 'search'], custom: ['Custom Button', 'plus'], text: ['Custom Text', 'edit'],
    rating: ['Rating', 'star']
  };
  // Outline icons (24px grid) shared by the palette, structure rows and inspector.
  var icons = {
    type: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    store: '<path d="m3 9 1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8M10 20v-5h4v5"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><path d="M7 7h.01"/>',
    left: '<path d="M17 10H3M21 6H3M21 14H3M17 18H3"/>',
    center: '<path d="M18 10H6M21 6H3M21 14H3M18 18H6"/>',
    right: '<path d="M21 10H7M21 6H3M21 14H3M21 18H7"/>',
    map: '<path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4zM8 2v16M16 6v16"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>',
    nav: '<path d="m3 11 19-9-9 19-2-8-8-2z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
    plus: '<circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    grip: '<circle cx="4" cy="5" r="1.7"/><circle cx="10" cy="5" r="1.7"/><circle cx="4" cy="12" r="1.7"/><circle cx="10" cy="12" r="1.7"/><circle cx="4" cy="19" r="1.7"/><circle cx="10" cy="19" r="1.7"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    undo: '<path d="M3 12a9 9 0 1 0 3-6.7M3 12V5M3 12h7"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3" cy="6" r="1.5"/><circle cx="3" cy="12" r="1.5"/><circle cx="3" cy="18" r="1.5"/>',
    sidebar: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/>',
    titlebox: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h6"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.86L12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z"/>'
  };
  function ico(name, extra) {
    return '<svg class="asl-ico asl-ico--' + name + (extra ? ' ' + extra : '') + '" viewBox="' + (name === 'grip' ? '0 0 14 24' : '0 0 24 24') + '" aria-hidden="true" focusable="false">' + icons[name] + '</svg>';
  }
  var fontSizes = ['11px', '12px', '13px', '14px', '15px', '16px', '18px', '20px', '22px', '24px'];
  var legacySizes = {'var(--sl-title-size)': 'Title size', 'var(--sl-font-size)': 'Address size', 'var(--sl-label-size)': 'Label size'};
  var spacings = [0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 60];
  var nativeSelectors = {
    list: {title: '.sl-addr-list-title', image: '.sl-logo-cont,.sl-logo-box', address: '.sl-addr', email: '.sl-email', phone: '.sl-phone', status: '.sl-store-status', hours: '.sl-hours', categories: '.sl-categories', description: '.sl-desc', social: '[class*="social"]', distance: '.sl-miles', directions: '.s-direction', website: '.s-visit-website'},
    infobox: {title: 'h3', image: '.img_box,.sl-store-logo,.image_map_popup,.sl7-popup-image', address: '.sl-tag', email: 'a[href^="mailto:"]', phone: 'a[href^="tel:"]', hours: '.txt-hours', categories: '.sl-cat-tag', description: '.short-desc', distance: '.icon-location-1', directions: '.asl-buttons', zoom: '.asl-buttons', website: '.asl-buttons'}
  };
  // {{:social_icons}} renders a ready-made HTML string at runtime, but in the
  // raw template source it's just a text token — no element with a "social"
  // class exists yet for a CSS selector to match. Walk the parsed source's
  // text nodes directly to find it.
  function findSocialToken(source) {
    var walker = document.createTreeWalker(source, NodeFilter.SHOW_TEXT), text;
    while ((text = walker.nextNode())) {if (text.nodeValue.indexOf('{{:social_icons}}') >= 0) return text;}
    return null;
  }
  function detectFields(markup, part, runtimeDoc) {
    var source = document.createElement('div'); source.innerHTML = markup;
    var selectors = nativeSelectors[part], runtimeRoots = [];
    if (part === 'list') runtimeRoots = Array.from(runtimeDoc.querySelectorAll('li.sl-item'));
    else runtimeDoc.querySelectorAll('li.sl-item').forEach(function (row) {
      if (!row.store) return;
      var content = document.createElement('div'); content.innerHTML = row.store.getInfoWindowContent();
      if (row.store.props_.link) content.dataset.hasWebsite = 'true';
      runtimeRoots.push(content);
    });
    var found = [];
    Object.keys(selectors).forEach(function (type) {
      var node = type === 'social' ? findSocialToken(source) : source.querySelector(selectors[type]);
      if (!node) return;
      // Distance depends on the visitor's location, not the store's data, so
      // the live preview often has none to show — the template still has it.
      var available = type === 'distance' || runtimeRoots.some(function (root) {
        if (part === 'infobox' && type === 'website') return root.dataset.hasWebsite === 'true';
        return !!root.querySelector(selectors[type]);
      });
      if (!available) return;
      var item = field(type);
      // A list field's class is sometimes on an inner <a> rather than the
      // row itself (e.g. Template 3's Website link, <li><i>...</i><a
      // class="s-visit-website">...) — climb to the enclosing <li> first, or
      // its icon (a sibling of that <a>, not a descendant) is missed here
      // and then stripped by compile() as soon as the field is edited.
      var iconRoot = (type !== 'social') && (part === 'infobox' && node.closest('.info-addr-inner') || part === 'list' && node.closest('li') || node);
      item.icon = !!(iconRoot && iconRoot.querySelector('i'));
      if (type === 'image') {
        var title = source.querySelector(selectors.title);
        // Templates 0-4's InfoBox also has a hidden banner logo above the
        // title; the logo that actually sits beside the content is .img_box,
        // in the address row — judge left/right from that one, or every edit
        // would flip it to the left of the address.
        var sideLogo = part === 'infobox' && source.querySelector('.img_box'), sideAddress = sideLogo && source.querySelector(selectors.address);
        if (sideLogo && sideAddress) item.position = (sideLogo.compareDocumentPosition(sideAddress) & 4) ? 'left' : 'right';
        else item.position = title && (node.compareDocumentPosition(title) & 4) ? 'left' : 'right';
      }
      found.push({node: node, item: item});
    });
    found.sort(function (a, b) {return a.node === b.node ? 0 : (a.node.compareDocumentPosition(b.node) & 4) ? -1 : 1;});
    var items = found.map(function (entry) {return entry.item;});
    // Image/Logo isn't draggable (it only has a left/right position toggle),
    // so keep it pinned first instead of wherever it sits in the markup —
    // stuck in the middle, it blocks reordering everything around it.
    var imageIndex = items.findIndex(function (item) {return item.type === 'image';});
    if (imageIndex > 0) items.unshift(items.splice(imageIndex, 1)[0]);
    // Template List's native {{stars rating}} (a bare tag, no element to
    // match) is its Rating field, right under the title.
    if (hasNativeStars(markup, part)) items.splice(items.findIndex(function (item) {return item.type === 'title';}) + 1, 0, field('rating'));
    return items;
  }
  // Native stars only — not the Builder's own Rating row (<span class="txt-stars">).
  function hasNativeStars(markup, part) {
    return part === 'list' && String(markup).replace(/<span class="txt-stars">\{\{stars rating\}\}/g, '').indexOf('{{stars rating}}') >= 0;
  }
  var models = {}, section = 'list', selected = 0, generation = 0, active = false, saving = false, actionsCollapsed = false, listCollapsed = {}, titleBoxCollapsed = false, currentTemplate = 'template-0';
  // Remembers whether the Add Elements column is collapsed, across template switches and reloads.
  var elementsCollapsed = false;
  try {elementsCollapsed = window.localStorage.getItem('aslBuilderElementsCollapsed') === '1';} catch (_) {}
  var $pane, $inspector, $elements, builderDoc, request, message, observer, previewDoc, timer;
  // Add Elements and the Inspector (field settings) share the same corner
  // of the workspace — Add Elements open to browse/add fields, or the
  // Inspector open to edit whichever one is selected — so opening one
  // collapses the other instead of both competing for space at once.
  function setElementsCollapsed(value) {
    elementsCollapsed = value;
    try {window.localStorage.setItem('aslBuilderElementsCollapsed', elementsCollapsed ? '1' : '0');} catch (_) {}
    $('.asl-customizer__workspace').toggleClass('is-elements-collapsed', elementsCollapsed);
    $('.asl-elements-toggle').attr('aria-expanded', String(!elementsCollapsed)).attr('title', elementsCollapsed ? 'Expand panel' : 'Collapse panel');
  }
  // Under 1300px there isn't room for Add Elements, Template Structure and
  // the Inspector side by side without squeezing the live preview, so only
  // one of the three shows at a time (Add Elements by default) — see
  // the max-width:1299px rules in ui-customizer.css. Wider than that this is
  // a no-op: all three keep their own column and this class has no effect.
  var mobilePanel = 'elements';
  function setMobilePanel(panel) {
    mobilePanel = panel;
    $('.asl-customizer__workspace')
      .toggleClass('asl-mobile-panel-elements', panel === 'elements')
      .toggleClass('asl-mobile-panel-inspector', panel === 'inspector');
  }
  function esc(value) {
    return $('<div>').text(String(value == null ? '' : value)).html().replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/{/g, '&#123;').replace(/}/g, '&#125;');
  }
  function customFields() {return (window.ASL_CUSTOMIZER && Array.isArray(window.ASL_CUSTOMIZER.customFields)) ? window.ASL_CUSTOMIZER.customFields : [];}
  // Fields that share a <ul> in this template (see ASLNativeTemplate.liGroups)
  // must stay contiguous — splitting them up with an unrelated field, or moving
  // one out past the group entirely, is what produces broken/duplicated markup.
  function liGroups(current) {
    if (!current.nativeSource) return null;
    if (current._liGroupsFor !== current.nativeSource) {
      current._liGroups = window.ASLNativeTemplate.liGroups(current.nativeSource, current.section);
      current._liGroupsFor = current.nativeSource;
      // Template List: Directions/Website are <li>s in the right column's
      // own <ul>, but they're the CTA buttons, not a second Address List.
      if (current._liGroups && currentTemplate === 'template-list' && current.section === 'list') {
        current._liGroups = Object.assign({}, current._liGroups);
        delete current._liGroups.directions; delete current._liGroups.website;
      }
    }
    return current._liGroups;
  }
  // Actions (CTA) is itself a lock group, same as an li-group — a content
  // field dragged into the middle of it splits it into two "Actions (CTA)"
  // blocks instead of reordering within one, so it's checked the same way.
  function lockGroup(item, groups) {
    // An action-type field (e.g. Template 3's Website link) can itself be a
    // genuine <li> inside a shared-markup list — check that first, since it's
    // then really part of that group, not the native Directions/Website
    // button bar elsewhere in the template.
    var group = groups && groups[item.type];
    if (group !== undefined) return 'list:' + group;
    // Directions/Website/Zoom/Custom otherwise sit together under one Actions
    // (CTA) group, same as any other shared-markup group — a content field
    // dragged into the middle of them splits the group instead of reordering
    // within it.
    if (isAction(item.type)) return 'actions';
    return null;
  }
  function isValidOrder(fields, groups) {
    var positions = {};
    fields.forEach(function (item, index) {
      var group = lockGroup(item, groups);
      if (group === null) return;
      (positions[group] = positions[group] || []).push(index);
    });
    return Object.keys(positions).every(function (group) {
      var indexes = positions[group];
      return Math.max.apply(null, indexes) - Math.min.apply(null, indexes) + 1 === indexes.length;
    });
  }
  // The title is always the page's own heading — nothing (in either the Store
  // List or the InfoBox) should end up stacked above it. Image/Logo is exempt:
  // it isn't a stacked row at all, just a left/right position next to the
  // content, pinned first in this list purely for easy access.
  // Template List's Categories natively sits above the title (sl-cat-tag).
  var titleLockExempt = {'template-list': {list: ['categories']}};
  function violatesTitleLock(fields) {
    var titleIndex = fields.findIndex(function (item) {return item.type === 'title';});
    if (titleIndex < 0) return false;
    var exempt = (titleLockExempt[currentTemplate] && titleLockExempt[currentTemplate][section]) || [];
    for (var i = 0; i < titleIndex; i++) {
      if (fields[i].type !== 'image' && exempt.indexOf(fields[i].type) < 0) return true;
    }
    return false;
  }
  // Template 2's Store List: Store Title, Categories and Distance are fixed
  // in place — not reorderable at all, by drag or by the move buttons. This
  // is specific to that one template/section; every other template/section
  // is unaffected.
  // Its InfoBox Address sits beside the logo in the header row; the markup has
  // no other spot for it, so dragging it down pulled the address list in there.
  var fixedFieldTypes = {'template-2': {list: ['title', 'categories', 'distance'], infobox: ['address']}, 'template-3': {infobox: ['address']}, 'template-4': {infobox: ['address']}, 'template-6': {list: ['distance']}, 'template-0': {infobox: ['address']}, 'template-list': {list: ['distance']}, 'template-list-2': {list: ['address', 'distance', 'social']}};
  // Templates where the Actions (CTA) buttons must stay the last thing in the
  // Store List and InfoBox — nothing may be placed below them, except the
  // listed types (Template 3's Distance natively shares the buttons row).
  var actionsLastTemplates = {'template-0': [], 'template-1': ['distance'], 'template-2': [], 'template-3': ['distance'], 'template-4': [], 'template-5': [], 'template-6': [], 'template-7': [], 'template-list': [], 'template-list-2': []};
  // Palette entries a template's markup has no place for (Template 5's Store
  // List is just title/address/phone — no buttons row, logo, email etc.).
  var unsupportedTypes = {'template-5': {list: ['email', 'description', 'image', 'rating', 'directions', 'website', 'custom']}, 'template-6': {infobox: ['distance']}, 'template-list-2': {list: ['categories']}};
  // Free keeps the core Template 0 layout editor useful while presenting the
  // richer content elements as discoverable Pro upgrades.
  var proTypes = {rating: true, social: true, text: true, custom: true};
  function isProType(type) {return !!proTypes[type];}
  function showProUpgrade() {
    var customizer = window.ASL_CUSTOMIZER || {}, strings = customizer.strings || {};
    var openUpgrade = function () {
      if (customizer.upgradeUrl) window.open(customizer.upgradeUrl, '_blank', 'noopener');
    };
    if (typeof window.aswal !== 'function') {openUpgrade(); return;}
    aswal({
      title: strings.proBuilderTitle || 'Add richer content to every store',
      text: strings.proBuilderDetail || 'Upgrade to Pro to add Rating Stars, Social Icons, Custom Buttons and Custom Text, plus unlock nine additional locator templates.',
      type: 'info', showCancelButton: true,
      confirmButtonText: strings.proBuilderUpgrade || 'Upgrade to Pro',
      cancelButtonText: strings.proBuilderContinue || 'Continue with Free'
    }).then(openUpgrade).catch(aswal.noop);
  }
  // Rating is a Store List element everywhere except Template 5, whose InfoBox
  // side panel shows it.
  var infoboxRatingTemplates = ['template-5'];
  // Template 4's Store List shows Store Title in its own box beside the logo.
  // Fields flagged titleBox render in that box under the title, kept as one
  // contiguous run right after it; everything else goes above the address list.
  var titleBoxTemplates = ['template-4'];
  function usesTitleBox(part) {return titleBoxTemplates.indexOf(currentTemplate) >= 0 && (part || section) === 'list';}
  function inTitleBox(item) {return item.type === 'title' || item.titleBox === true;}
  function canJoinTitleBox(item, current) {
    var groups = liGroups(current || model());
    return item.type !== 'image' && item.type !== 'title' && !isAction(item.type) && !(groups && groups[item.type] !== undefined);
  }
  function syncTitleBox(current) {
    if (!current || !usesTitleBox(current.section) || !current.nativeSource) return;
    var fields = current.fields, title = fields.findIndex(function (f) {return f.type === 'title';});
    if (title < 0) return;
    // Layouts saved before this existed: Description natively sits in the box.
    if (!fields.some(function (f) {return typeof f.titleBox === 'boolean';})) {
      for (var k = title + 1; k < fields.length && fields[k].type === 'description'; k++) fields[k].titleBox = true;
    }
    var open = true;
    fields.forEach(function (f, i) {
      if (i <= title) return;
      var member = open && f.titleBox === true && canJoinTitleBox(f, current);
      if (!member) open = false;
      f.titleBox = member;
    });
  }
  // An action-type field that's really an li in a shared list (Template 3's
  // Website link) isn't part of the CTA buttons.
  function isCtaField(item) {
    var groups = model() && liGroups(model());
    return isAction(item.type) && !(groups && groups[item.type] !== undefined);
  }
  function firstCtaIndex(fields) {return fields.findIndex(isCtaField);}
  function violatesActionsLast(fields) {
    var allowed = actionsLastTemplates[currentTemplate];
    if (!allowed) return false;
    var first = firstCtaIndex(fields);
    return first >= 0 && fields.some(function (item, index) {return index > first && !isCtaField(item) && allowed.indexOf(item.type) < 0;});
  }
  // Template 5's InfoBox shows Categories right under the title, in a fixed
  // spot in the markup (like Image/Logo) rather than among the reorderable
  // address/phone/email list — pin it the same non-draggable way.
  var pinnedFieldTypes = {'template-5': {infobox: ['categories']}};
  function isPinned(item) {
    if (item.type === 'image' || item.type === 'title') return true;
    var pinned = pinnedFieldTypes[currentTemplate] && pinnedFieldTypes[currentTemplate][section];
    if (pinned && pinned.indexOf(item.type) >= 0) return true;
    var fixed = fixedFieldTypes[currentTemplate] && fixedFieldTypes[currentTemplate][section];
    return !!(fixed && fixed.indexOf(item.type) >= 0);
  }
  function violatesFixedPosition(fields) {
    var locked = fixedFieldTypes[currentTemplate] && fixedFieldTypes[currentTemplate][section];
    if (!locked) return false;
    var original = model().fields;
    return fields.some(function (item, index) {return locked.indexOf(item.type) >= 0 && original.indexOf(item) !== index;});
  }
  function field(type) {
    // Custom Text defaults right after the address list (see
    // insertionIndex), so it needs its own breathing room there by default.
    return {type: type, label: definitions[type][0], visible: true, icon: true, showLabel: false,
      position: 'right', align: 'left', top: type === 'text' ? 10 : 0, bottom: type === 'text' ? 14 : 6, color: '', bg: '', size: '', mode: 'auto', url: '#', openLink: 'new', linkField: type === 'custom' ? 'website' : '', text: type === 'custom' ? 'Learn more' : 'Additional store information'};
  }
  function normalize(item) {
    var output = field(item.type);
    ['visible', 'icon', 'showLabel', 'titleBox'].forEach(function (key) {if (typeof item[key] === 'boolean') output[key] = item[key];});
    // Custom Button's text becomes an <a> label, not a paragraph — cap it
    // short like a real button, unlike Custom Text's full-length textarea.
    ['label', 'text'].forEach(function (key) {if (typeof item[key] === 'string') output[key] = item[key].slice(0, key !== 'text' ? 80 : output.type === 'custom' ? 40 : 500);});
    output.position = item.position === 'left' ? 'left' : 'right';
    output.align = /^(left|center|right)$/.test(item.align) ? item.align : 'left';
    output.mode = /^(auto|full|link)$/.test(item.mode) ? item.mode : 'auto';
    output.color = /^#[0-9a-f]{6}$/i.test(item.color) ? item.color : '';
    output.bg = /^#[0-9a-f]{6}$/i.test(item.bg) ? item.bg : '';
    output.url = typeof item.url === 'string' && /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(item.url.trim()) ? item.url.trim().slice(0, 2000) : '#';
    output.openLink = item.openLink === 'same' ? 'same' : 'new';
    output.linkField = typeof item.linkField === 'string' && (item.linkField === 'website' || customFields().some(function (f) {return f.name === item.linkField;})) ? item.linkField : '';
    output.size = legacySizes[item.size] || fontSizes.indexOf(item.size) >= 0 ? item.size : '';
    ['top', 'bottom'].forEach(function (key) {output[key] = Math.max(0, Math.min(60, Number(item[key]) || 0));});
    return output;
  }
  function isAction(type) {return ['directions', 'website', 'zoom', 'custom'].indexOf(type) >= 0;}
  function compile(model) {
    if (!model.nativeSource) throw new Error('The original template is still loading.');
    syncTitleBox(model);
    return window.ASLNativeTemplate.compile(model.nativeSource, model.fields, model.section, {template: currentTemplate});
  }
  function changed() {return Object.keys(models).some(function (key) {return models[key].dirty;});}
  function model() {return models[section];}
  function html(part) {var current = models[part]; return current && (current.resetMarkup || (current.dirty || current.generated ? compile(current) : current.original));}
  function resolvePreviewMarkup(markup, win) {
    // Mirrors includes/helper.php's own generic [Word] translation pass —
    // that one runs on saved/loaded template content server-side, so the
    // Builder's own live, unsaved preview needs the same strip to look
    // right; kept generic (not a fixed label list) so it also covers
    // Custom Button's own user-typed, bracket-wrapped text.
    markup = markup.replace(/\[([^\]]*)\]/g, function (match, word) {return word;});
    if (win.ASL_REMOTE.preview_data === 'dummy') {
      markup = markup.replace(/\{\{:URL\}\}Logo\//g, function () {return esc(win.asl_configuration.PLUGIN_URL + 'admin/images/');});
    }
    return markup.replace(/\{\{:URL\}\}/g, function () {return esc(win.asl_configuration.URL);});
  }
  function renderElements(current) {
    if (!$elements) return;
    // Only Categories and Social are ever locked out — everything else stays
    // freely addable even when a template's list doesn't show it by default,
    // so a user who wants it anyway isn't blocked. Most templates' InfoBox
    // genuinely has no markup for either, so both stay locked there; the List
    // is normally left alone, except Template 5's list (title/address/phone
    // only — no categories or social there either, unlike its InfoBox, which
    // does show categories).
    var checkSupport = section === 'infobox' || currentTemplate === 'template-5';
    var supported = checkSupport && current.nativeSource && window.ASLNativeTemplate.supportedFields(current.nativeSource, section);
    // Status/Hours join Categories/Social here for the InfoBox: compile()
    // has no "Store Status" markup to match in any InfoBox (only one legacy
    // template even renders it, under a class compile() doesn't look for),
    // and Opening Hours needs a .txt-hours element that plenty of InfoBoxes
    // simply don't have (e.g. Template 4) — adding either there would sit in
    // the Structure list and render nothing, same as Categories/Social did.
    var lockable = {categories: true, social: true, status: section === 'infobox', hours: section === 'infobox', description: section === 'infobox'};
    var palette = '<h3><span class="asl-elements-title">Add Elements</span><button type="button" class="asl-elements-toggle" aria-expanded="' + (elementsCollapsed ? 'false' : 'true') + '" title="' + (elementsCollapsed ? 'Expand panel' : 'Collapse panel') + '">' + ico('sidebar') + '</button></h3><p>Drag or click to add to the template.</p>';
    ['Content', 'Actions & CTA'].forEach(function (group) {
      palette += '<h4>' + group + '</h4>';
      // Store Status and Opening Hours are alternate renderings of the same
      // "Hours Format" setting (Appearance tab) — the frontend only ever
      // shows one of them (see showStoreStatus below), so only the one that
      // actually applies is offered here; the other would just sit unused.
      var showStoreStatus = !!(window.ASL_CUSTOMIZER && window.ASL_CUSTOMIZER.showStoreStatus);
      ['title','address','email','phone','status','hours','categories','description','image','distance','text','rating','directions','website','custom','social','zoom'].forEach(function (type) {
        if ((isAction(type) ? 'Actions & CTA' : 'Content') !== group || (section === 'list' && type === 'zoom') || (section === 'infobox' && type === 'rating' && infoboxRatingTemplates.indexOf(currentTemplate) < 0)) return;
        // This guard previously only ran for the Store List; the InfoBox
        // showed both Store Status and Opening Hours together, which is the
        // same "two renderings of one setting" problem the List already had.
        // The InfoBox can't show Store Status at all, so Opening Hours stays
        // addable there whatever the setting.
        if (type === 'status' && !showStoreStatus && section === 'list') return;
        if (type === 'hours' && showStoreStatus && section === 'list') return;
        var exists = type !== 'text' && current.fields.some(function (item) {return item.type === type;});
        // This template's own markup has nothing to hold this field — adding
        // it would just sit in the Structure list and render nothing.
        var unsupported = lockable[type] && supported && supported.indexOf(type) < 0;
        // compile() can't create Store Status markup, so a List without any
        // (e.g. Template 3) would only get a field that renders nothing.
        var lockedHere = unsupportedTypes[currentTemplate] && unsupportedTypes[currentTemplate][section];
        if (lockedHere && lockedHere.indexOf(type) >= 0) unsupported = true;
        if (type === 'status' && section === 'list' && current.nativeSource && window.ASLNativeTemplate.supportedFields(current.nativeSource, 'list').indexOf('status') < 0) unsupported = true;
        var proLocked = isProType(type);
        palette += '<button type="button" class="' + (current.fields[selected] && current.fields[selected].type === type ? 'is-selected' : '') + '" draggable="' + (unsupported || proLocked ? 'false' : 'true') + '" data-add-element="' + type + '"' + (exists ? ' data-added="true"' : '') + (proLocked ? ' data-pro-locked="true" aria-label="' + esc(definitions[type][0]) + ' — Pro" title="Available in Pro"' : '') + (unsupported && !proLocked ? ' data-unsupported="true" disabled title="This template has no place to show ' + esc(definitions[type][0]) + '."' : '') + '>' + (proLocked ? ico('zap', 'asl-palette-grip') : ico('grip', 'asl-palette-grip')) + ico(definitions[type][1]) + '<span>' + definitions[type][0] + '</span>' + (proLocked ? '<span class="asl-builder-pro-badge">PRO</span>' : (exists ? '<span class="asl-palette-added" aria-label="Added">✓</span>' : '')) + '</button>';
      });
    });
    $elements.html(palette);
  }
  function addElement(type) {
    if (!definitions[type] || !model() || model().pending || model().fields.length >= 30) return;
    if (isProType(type)) {showProUpgrade(); return;}
    var locked = unsupportedTypes[currentTemplate] && unsupportedTypes[currentTemplate][section];
    if ((locked && locked.indexOf(type) >= 0) || (section === 'infobox' && type === 'rating' && infoboxRatingTemplates.indexOf(currentTemplate) < 0)) return;
    var existing = model().fields.findIndex(function (item) {return item.type === type;});
    if (type !== 'text' && existing >= 0) {selected = existing; setElementsCollapsed(true); setMobilePanel('inspector'); render(); inspect(); return;}
    // Custom Button needs somewhere to link to. With no custom field to offer
    // yet, ask once whether to create one on the spot (e.g. a Coupon URL)
    // instead of silently leaving every new button pointed at Website.
    if (type === 'custom' && !customFields().length) {offerCustomLinkField(function (name) {insertElement(type, name);}); return;}
    if (type === 'rating') ensureRatingField();
    if (type === 'social') ensureSocialFields();
    insertElement(type);
  }
  // Facebook, Instagram, LinkedIn, YouTube, X (Twitter) — the fixed set
  // {{:social_icons}} (includes/helper.php's social_icons()) looks for by
  // platform. Confirm once only when none exist yet; once at least one
  // platform field exists, just quietly fill in whatever's still missing —
  // matches "add fields, user decides what to actually fill in".
  var socialPlatformLabels = {facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn', youtube: 'YouTube', twitter: 'X (Twitter)'};
  function ensureSocialFields() {
    var existing = customFields();
    var hasAnySocial = existing.some(function (f) {return f.type === 'social';});
    var missing = Object.keys(socialPlatformLabels).filter(function (platform) {
      return !existing.some(function (f) {return f.platform === platform || f.name === platform + '_url';});
    });
    if (!missing.length) return;
    var strings = (window.ASL_CUSTOMIZER && window.ASL_CUSTOMIZER.strings) || {};
    function createFields() {
      var payload = {};
      missing.forEach(function (platform) {
        payload[platform + '_url'] = {name: platform + '_url', label: socialPlatformLabels[platform], type: 'social', options: '', require: 0, section: 'other', css_class: '', platform: platform};
      });
      $.ajax({url: window.ASL_CUSTOMIZER.ajaxUrl, method: 'POST', dataType: 'json', data: {action: 'asl_ajax_handler', 'sl-action': 'ensure_custom_fields', 'asl-nounce': window.ASL_CUSTOMIZER.nonce, fields: payload}})
        .done(function (response) {
          if (!response || !response.success) return;
          window.ASL_CUSTOMIZER.customFields = (window.ASL_CUSTOMIZER.customFields || []).concat(Object.keys(payload).map(function (name) {return {name: name, label: payload[name].label, type: 'social', platform: payload[name].platform};}));
        });
    }
    if (hasAnySocial) {createFields(); return;}
    if (typeof window.aswal !== 'function') {createFields(); return;}
    aswal({
      title: strings.addSocialConfirm || 'Add social icon fields?',
      text: strings.addSocialConfirmDetail || 'No social icon fields exist yet. Add fields for Facebook, Instagram, LinkedIn, YouTube and X (Twitter) now? Only the ones you fill in from Manage Store will show.',
      type: 'question',
      showCancelButton: true,
      confirmButtonText: strings.addSocialAdd || 'Add Fields'
    }).then(createFields).catch(aswal.noop);
  }
  // Rating Stars (https://agilestorelocator.com/wiki/how-to-include-rating-stars/)
  // reads a fixed "rating" custom field — silently create it the first time
  // this element is used (never touching any other existing field: the new
  // ensure_custom_field route merges server-side against the real saved set,
  // unlike save_custom_fields' full replace), then tell the admin once where
  // to actually enter values per store.
  function ensureRatingField() {
    if (customFields().some(function (f) {return f.name === 'rating';})) return;
    var strings = (window.ASL_CUSTOMIZER && window.ASL_CUSTOMIZER.strings) || {};
    $.ajax({url: window.ASL_CUSTOMIZER.ajaxUrl, method: 'POST', dataType: 'json', data: {action: 'asl_ajax_handler', 'sl-action': 'ensure_custom_field', 'asl-nounce': window.ASL_CUSTOMIZER.nonce, name: 'rating', label: 'Rating', type: 'text'}})
      .done(function (response) {
        if (!response || !response.success) return;
        window.ASL_CUSTOMIZER.customFields = (window.ASL_CUSTOMIZER.customFields || []).concat([{name: 'rating', label: 'Rating', type: 'text'}]);
        if (response.created && typeof window.aswal === 'function') {
          aswal({
            title: strings.ratingFieldAdded || 'Rating field added',
            text: strings.ratingFieldAddedDetail || 'A "Rating" field has been added under Manage Additional Fields. Set each store\'s rating (1-5, decimals allowed) from Manage Store.',
            type: 'success'
          }).catch(aswal.noop);
        }
      });
  }
  function insertElement(type, linkField) {
    if (!model()) return;
    var index = type === 'image' ? 0 : window.ASLNativeTemplate.insertionIndex(model().nativeSource, model().fields, type, section);
    // Types allowed below the CTA (Template 1/3's Distance) go back to their
    // native spot after the buttons instead of being pulled above them.
    if (actionsLastTemplates[currentTemplate] && !isAction(type) && actionsLastTemplates[currentTemplate].indexOf(type) < 0) {
      var firstAction = firstCtaIndex(model().fields);
      if (firstAction >= 0 && index > firstAction) index = firstAction;
    }
    // Template List's right column is Distance + buttons only, and List 2's
    // Social sits inside the buttons box: new content stays above them.
    var contentLimit = section === 'list' && {'template-list': 'distance', 'template-list-2': 'social'}[currentTemplate];
    if (contentLimit && !isAction(type)) {
      var limitAt = model().fields.findIndex(function (f) {return f.type === contentLimit;});
      if (limitAt >= 0 && index > limitAt) index = limitAt;
    }
    // Never land inside a group it doesn't belong to (e.g. Description added
    // between Template 2's InfoBox Phone and Distance, splitting the Address
    // List in two): go after that list, or above the CTA buttons.
    var fieldsNow = model().fields, groupsNow = liGroups(model()), ownGroup = lockGroup({type: type}, groupsNow);
    var around = index > 0 && index < fieldsNow.length ? lockGroup(fieldsNow[index - 1], groupsNow) : null;
    if (around !== null && around !== ownGroup && around === lockGroup(fieldsNow[index], groupsNow)) {
      if (around === 'actions') {while (index > 0 && lockGroup(fieldsNow[index - 1], groupsNow) === around) index--;}
      else {while (index < fieldsNow.length && lockGroup(fieldsNow[index], groupsNow) === around) index++;}
    }
    var item = field(type);
    if (usesTitleBox() && fieldsNow[index - 1] && inTitleBox(fieldsNow[index - 1]) && fieldsNow[index] && fieldsNow[index].titleBox && canJoinTitleBox(item)) item.titleBox = true;
    // A re-added logo goes back to where the template has it (List 2's sits
    // on top of the card) — field()'s default 'right' would push it to the
    // end of its row, i.e. under everything in a stacked card.
    if (type === 'image') item.position = nativeImagePosition();
    if (type === 'custom') item.linkField = linkField || (customFields().length ? customFields()[0].name : 'website');
    model().fields.splice(index, 0, item); selected = index; setElementsCollapsed(true); setMobilePanel('inspector'); edit(); inspect();
  }
  function offerCustomLinkField(done) {
    var strings = (window.ASL_CUSTOMIZER && window.ASL_CUSTOMIZER.strings) || {};
    if (typeof window.aswal !== 'function') {done(); return;}
    aswal({
      title: strings.addFieldConfirm || 'Add a custom field?',
      type: 'question',
      input: 'text',
      inputPlaceholder: strings.addFieldPrompt || 'Name for the new field (e.g. "Coupon URL"):',
      inputValidator: function (value) {
        return new Promise(function (resolve, reject) {
          value && value.trim() ? resolve() : reject(strings.addFieldRequired || 'Please enter a name for the field.');
        });
      },
      showCancelButton: true,
      confirmButtonText: strings.addFieldAdd || 'Add Field'
    }).then(function (value) {
      var label = value.trim().slice(0, 80);
      var name = label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 50) || 'custom_field';
      // Safe to send just this one field: save_custom_fields replaces the
      // whole stored set, but this path only ever runs when customFields() is
      // already empty, so there's nothing existing to lose.
      var payload = {}; payload[name] = {name: name, label: label, type: 'text', options: '', require: 0, section: 'other', css_class: '', platform: ''};
      $.ajax({url: window.ASL_CUSTOMIZER.ajaxUrl, method: 'POST', dataType: 'json', data: {action: 'asl_ajax_handler', 'sl-action': 'save_custom_fields', 'asl-nounce': window.ASL_CUSTOMIZER.nonce, fields: payload}})
        .done(function (response) {
          if (response && response.success) {
            window.ASL_CUSTOMIZER.customFields = (window.ASL_CUSTOMIZER.customFields || []).concat([{name: name, label: label, type: 'text'}]);
            done(name);
          } else {
            aswal({title: strings.addFieldFailed || 'Could not create the field. Linking to the store Website instead.', type: 'error'}).catch(aswal.noop);
            done();
          }
        })
        .fail(function () {
          aswal({title: strings.addFieldFailed || 'Could not create the field. Linking to the store Website instead.', type: 'error'}).catch(aswal.noop);
          done();
        });
    }).catch(function () {done();});
  }
  // The builder canvas copies rendered store markup and template styles. Maps,
  // filters and dialogs remain in the original runtime iframe, outside this canvas.
  function syncBuilderPreview() {
    if (!active || !previewDoc) return;
    // render() calls this immediately on activate(), before applyPreview()
    // has a chance to check freshness itself — if the live preview iframe is
    // mid-reload to a just-switched template, previewDoc can still be the
    // outgoing template's document at that moment. Skip cloning it in; once
    // the iframe actually catches up, applyPreview's own 'load' handler calls
    // this again with a previewDoc that passes.
    if (!previewMatchesTemplate(previewDoc.defaultView)) return;
    var frame = document.getElementById('asl-builder-preview');
    if (!frame) {
      frame = document.createElement('iframe'); frame.id = 'asl-builder-preview';
      frame.title = 'Builder layout preview';
      document.querySelector('.asl-preview-stage').appendChild(frame);
    }
    frame.hidden = false;
    var doc = frame.contentDocument;
    if (!doc || !doc.body) return;
    if (builderDoc !== previewDoc) {
      doc.head.innerHTML = '';
      var base = doc.createElement('base'); base.href = previewDoc.baseURI; doc.head.appendChild(base);
      previewDoc.querySelectorAll('link[rel="stylesheet"],head style').forEach(function (node) {doc.head.appendChild(node.cloneNode(true));});
      var style = doc.createElement('style');
      // Template 6 and Template List render their card horizontally (an
      // image/content split, or a content+actions pol-lg-9/pol-lg-3 split)
      // that only kicks in at the real frontend's 992px Bootstrap breakpoint,
      // so they always need more than the vertical-card templates' 480px cap
      // or they fall back to their stacked mobile layout in the Builder even
      // with room to spare. Template List itself goes uncapped (100%, see
      // below) per explicit request, with its own .sl-container width/padding
      // override alongside it — Builder-preview-only, the real frontend is
      // unaffected. Template List 2 is a multi-column card grid on the real
      // frontend, not a single full-width row, so one previewed card gets its
      // own, narrower 550px cap instead of either of those.
      var builderPreviewMaxWidth = currentTemplate === 'template-list' ? null
        : currentTemplate === 'template-list-2' ? 550
        : currentTemplate === 'template-6' ? 1178 : 480;
      // Builder-preview-only: Template List's own .sl-container caps out at
      // 900px on the real frontend (@1200px+) — drop that cap and its padding
      // here so the card actually uses the uncapped width above instead of
      // being squeezed back down by its own inner container.
      var listContainerOverride = currentTemplate === 'template-list' ? '#asl-storelocator .sl-container{max-width:unset!important;padding:0!important}' : '';
      style.textContent = '#asl-storelocator .sl-item .sl-phone,#asl-storelocator .sl-item .sl-email{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:6px!important;min-width:0!important;line-height:1.5!important}/*#asl-storelocator .sl-item .sl-addr{display:flex!important;align-items:flex-start!important;justify-content:flex-start!important;gap:6px!important;min-width:0!important;line-height:1.5!important}*//*#asl-storelocator .sl-phone>i,#asl-storelocator .sl-email>i,#asl-storelocator .sl-addr>i{position:static!important;float:none!important;display:inline-block!important;flex:0 0 14px!important;width:14px!important;min-width:14px!important;margin:0!important;padding:0!important;line-height:1.5!important}*//*#asl-storelocator .sl-phone>a,#asl-storelocator .sl-email>a,#asl-storelocator .sl-addr>span{position:static!important;float:none!important;flex:1 1 auto!important;min-width:0!important;width:auto!important;display:block!important;margin:0!important;white-space:normal!important;overflow-wrap:anywhere!important;line-height:1.5!important}*/#asl-storelocator .sl-item .sl-hours{align-items:flex-start!important;gap:6px!important}/*#asl-storelocator .sl-hours i{line-height:1.5!important;flex:0 0 14px!important;width:14px!important;min-width:14px!important;margin:0!important}*/#asl-storelocator .sl-hours .txt-hours,#asl-storelocator .sl-hours .txt-hours span{line-height:1.5!important}html,body{margin:0!important;padding:0!important;background:#f5f8fc!important}body{padding:12px!important;background:#fff!important}#asl-storelocator,#asl-storelocator.asl-cont{width:100%!important;max-width:' + (builderPreviewMaxWidth ? builderPreviewMaxWidth + 'px' : '100%') + '!important;margin:0 auto!important;height:auto!important;min-height:0!important;border:0!important}#asl-storelocator .sl-main-cont,#asl-storelocator .sl-main-row,#asl-storelocator .asl-panel,#asl-storelocator .asl-panel-inner{position:static!important;width:100%!important;max-width:100%!important;flex:0 0 100%!important;height:auto!important;min-height:0!important;max-height:none!important;inset:auto!important;overflow:visible!important;transform:none!important}#asl-storelocator .sl-main-cont-box,#asl-storelocator .sl-list-wrapper{position:static!important;width:100%!important;max-width:100%!important;flex:0 0 auto!important;height:auto!important;min-height:0!important;max-height:none!important;inset:auto!important;overflow:visible!important;transform:none!important}#asl-storelocator li.sl-item,#asl-storelocator .sl-panel-cont{width:100%!important;max-width:100%!important;flex:0 0 100%!important}#asl-storelocator .asl-wrapper{padding:0!important}#asl-storelocator .sl-main-row{margin:0!important}#asl-storelocator .asl-overlay{display:none!important}.asl-builder-info-stage{box-sizing:border-box;width:100%;max-width:400px;margin:20px auto;padding:16px;background:#fff;border-radius:8px;box-shadow:0 6px 24px #203c6520}.asl-builder-info-stage .infoWindow:not(#asl-b1):not(#asl-b2){position:static!important;width:100%!important;max-width:none!important}.asl-structure-selected{outline:1px dashed #0866ff;outline-offset:2px}[data-asl-structure-field]{cursor:pointer}#asl-storelocator .Num_of_store{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;min-height:42px!important;padding:9px 11px!important;font-size:12px!important}#asl-storelocator .Num_of_store>span{white-space:nowrap!important;display:inline!important;flex:1 1 auto!important;width:auto!important;min-width:0!important}#asl-storelocator .Num_of_store span span{display:inline!important}#asl-storelocator .sl-list-sort{flex:0 0 auto!important;width:auto!important;display:flex!important;align-items:center!important;gap:5px!important;margin:0!important;font-size:11px!important}#asl-storelocator .sl-sort-select{font-size:11px!important;width:75px!important;min-width:0!important;max-width:90px!important}#asl-storelocator .infoWindow .infowindowContent{position:static!important;width:100%!important;max-height:none!important;overflow:visible!important}.asl-builder-info-stage .infoWindow{box-sizing:border-box!important;height:auto!important;padding:0!important;margin:0!important;left:auto!important;top:auto!important}#asl-storelocator .asl-panel-inner ul.store-locator{padding:0!important}.asl-builder-info-stage{border:1px solid #e1e7f1;background:var(--sl-infobox-bg,#fff)!important;color:var(--sl-infobox-color,#333)!important}.asl-builder-info-stage .sl-main-cont,.asl-builder-info-stage .asl-map,.asl-builder-info-stage .map-image,.asl-builder-info-stage .asl-map-canv,.asl-builder-info-stage .infoBox{height:auto!important;min-height:0!important;width:100%!important;max-width:100%!important;min-width:0!important;position:static!important;background:transparent!important;padding:0!important;margin:0!important;display:block!important}.asl-builder-info-stage .asl-main-info-panel{display:block!important;position:static!important;width:100%!important;height:auto!important}.asl-builder-info-stage .asl-group-slots{display:block!important;clear:both!important;margin-bottom:5px!important}.asl-builder-info-stage .asl-group-slots:last-child{margin-bottom:0!important}.asl-builder-info-stage .asl-day-lbl{display:inline-block!important;vertical-align:top!important;min-width:75px!important}.asl-builder-info-stage .asl-time-hrs{display:inline-block!important}.asl-builder-info-stage .asl-time-hrs>span{display:block!important}@media(max-width:350px){#asl-storelocator .sl-item{font-size:var(--sl-font-size,12px)!important}#asl-storelocator .sl-addr-list-title{font-size:var(--sl-title-size,15px)}#asl-storelocator .sl-logo-box img{max-width:65px!important}.asl-builder-info-stage{padding:12px!important;margin-top:12px!important}}' + listContainerOverride +
        // These two templates' horizontal split only switches on at the real
        // frontend's 992px Bootstrap breakpoint, which the Builder's own
        // preview column (however wide we make it) is in practice never
        // going to reach — so it's forced on here instead, at whatever
        // narrower width this iframe can actually offer, and left alone
        // (falls back to the stacked mobile layout) if that's under 500px.
        // Forcing the desktop column split at under 767px wide also leaves the
        // real stylesheet's own @media(max-width:767px) mobile rule active,
        // which lays the Directions/Website buttons out side by side (sized
        // for that mobile state's full-width sidebar) — reset them back to
        // their normal stacked desktop layout so they fit the now-narrow
        // 25% sidebar instead of overflowing it.
        '@media(min-width:500px){#asl-storelocator.asl-template-6 .sl-item .pol-lg-6{flex:0 0 50%!important;max-width:50%!important}#asl-storelocator.asl-template-list-2 .sl-item .sl-act-btns .sl-row>.pol-lg-6{flex:0 0 50%!important;max-width:50%!important}#asl-storelocator.asl-template-list-2 .sl-item .sl-act-btns .sl-row>.pr-lg-0{padding-right:0!important}#asl-storelocator.asl-template-list-2 .sl-item .sl-act-btns .sl-row{column-gap:0!important}#asl-storelocator.asl-template-list .sl-item-top-left.pol-lg-9{flex:0 0 75%!important;max-width:75%!important}#asl-storelocator.asl-template-list .sl-item-top-right.pol-lg-3{flex:0 0 25%!important;max-width:25%!important}#asl-storelocator.asl-cont.asl-template-list .sl-item-top-right ul{display:block!important;margin:0!important}#asl-storelocator.asl-cont.asl-template-list .sl-item-top-right ul li{margin-bottom:16px!important;width:auto!important;padding:0!important}#asl-storelocator.asl-cont.asl-template-list .sl-item-top-right ul li:last-child{margin-bottom:0!important}}';
      doc.head.appendChild(style);
      if (!doc.aslBuilderEvents) {
        doc.addEventListener('click', function (event) {
          var target = event.target.closest('[data-asl-structure-field]');
          if (target) {selected = Number(target.dataset.aslStructureField); setMobilePanel('inspector'); render(); inspect();}
          event.preventDefault(); event.stopPropagation();
        }, true);
        doc.aslBuilderEvents = true;
      }
      builderDoc = previewDoc;
    }
    var locator = previewDoc.getElementById('asl-storelocator'), root = locator.cloneNode(false);
    var title = doc.createElement('h3');
    title.className = 'asl-builder-preview-title';
    title.textContent = section === 'list' ? 'Preview: List' : 'Preview: InfoBox';
    title.style.cssText = 'font:600 14px system-ui;margin:0 0 16px;color:#15233d';
    if (section === 'list') {
      // Every template's CSS is written against the real ancestor chain down
      // to li.sl-item (class names vary a lot above that — search bars,
      // category-browse screens, print buttons, map panes — and differ by
      // template and even by current UI state). Rather than guess which
      // wrapper to clone whole, walk up from one real li.sl-item itself,
      // shallow-cloning each real ancestor (so its classes match exactly)
      // and nesting only that one row inside — every sibling (search,
      // filters, headers, other UI modes) is excluded automatically because
      // it was never an ancestor of the row to begin with.
      var firstItem = locator.querySelector('li.sl-item');
      if (firstItem) {
        var spine = firstItem.cloneNode(true);
        // Some templates (e.g. Template 1) keep part of the row collapsed by
        // CSS until a visitor clicks it open — that collapsed part still holds
        // fields the Structure panel lets you edit (categories, hours, etc.),
        // so force it open here, only in this isolated clone, using the real
        // row's own computed style to find what starts hidden.
        var liveNodes = firstItem.querySelectorAll('*'), cloneNodes = spine.querySelectorAll('*'), win = previewDoc.defaultView;
        liveNodes.forEach(function (liveNode, i) {
          if (win.getComputedStyle(liveNode).display === 'none') cloneNodes[i].style.setProperty('display', 'block', 'important');
        });
        var real = firstItem.parentElement;
        while (real && real !== locator) {
          var layer = real.cloneNode(false);
          layer.appendChild(spine);
          spine = layer;
          real = real.parentElement;
        }
        root.appendChild(spine);
      }
    } else {
      var runtime = previewDoc.defaultView;
      var firstRow = locator.querySelector('li.sl-item');
      var store = runtime.asl_view && runtime.asl_view.get('selectedStore') || (firstRow && firstRow.store);
      var stage = doc.createElement('div');
      stage.className = 'asl-builder-info-stage asl-wrapper';
      // Most templates' "InfoBox" is the map popup, so its color/spacing rules
      // are scoped through the real map's ancestor chain (.sl-main-cont
      // .asl-map .map-image .asl-map-canv .infoBox); recreate that (emptied of
      // real map chrome via the override stylesheet) so those rules apply
      // without re-patching each one here. Template 5 is the exception — its
      // "InfoBox" is a full detail panel that replaces the list, not a popup,
      // styled through .sl-main-cont .asl-main-info-panel instead. Template 4
      // is a second exception — its own CSS climbs through .asl-top-area
      // rather than .sl-main-cont at this level (e.g. the Actions buttons'
      // background-color rule), so recreating .sl-main-cont there leaves
      // those rules never matching anything — the buttons render but stay
      // text-colored-on-transparent, invisible against the card.
      var isPanelInfobox = currentTemplate === 'template-5';
      var mapAncestorClass = currentTemplate === 'template-4' ? 'asl-top-area' : 'sl-main-cont';
      stage.innerHTML = isPanelInfobox
        ? '<div class="sl-main-cont"><div class="asl-main-info-panel"></div></div>'
        : '<div class="' + mapAncestorClass + '"><div class="asl-map"><div class="map-image"><div class="asl-map-canv"><div class="infoBox"></div></div></div></div></div>';
      var infoBox = stage.querySelector(isPanelInfobox ? '.asl-main-info-panel' : '.infoBox');
      // The real template's own CSS sets a tall min-height on these wrapper
      // divs (e.g. Template 4's .asl-map-canv, sized for the actual map) —
      // that selector is far more specific than anything in our override
      // stylesheet, so it still wins over a plain CSS rule there. Setting it
      // inline with !important is the only way to reliably beat it.
      stage.querySelectorAll('.sl-main-cont,.asl-top-area,.asl-main-info-panel,.asl-map,.map-image,.asl-map-canv,.infoBox').forEach(function (node) {
        node.style.setProperty('height', 'auto', 'important');
        node.style.setProperty('min-height', '0', 'important');
      });
      if (store) {
        // getInfoWindowContent() renders from the store's real props_ — the
        // same setting-hidden fields (Description, Logo, …) this clone is
        // meant to preview need the same __preview*-fallback swap
        // applyPreview()'s own highlight() refresh already gets, or they
        // silently stay missing here even though the live iframe has them.
        var infoboxModel = models && models.infobox;
        withPreviewProps(store, infoboxModel && infoboxModel.fields, 'infobox', function () {
          infoBox.innerHTML = store.getInfoWindowContent();
        });
        infoBox.querySelectorAll('.asl-buttons').forEach(function (buttons) {
          var words = runtime.asl_configuration.words || {};
          var actions = [['directions', words.direction || 'Directions'], ['zoomhere', words.zoom || 'Zoom']];
          if (store.props_.link) actions.push(['a-website', words.detail || 'Website']);
          // data-builder-actions already lists only the visible ones, in the
          // Structure panel's own order — reorder to match it instead of
          // always rendering in this array's fixed order.
          var order = buttons.hasAttribute('data-builder-actions') ? buttons.getAttribute('data-builder-actions').split(' ') : null;
          if (order) actions = order.map(function (name) {return actions.filter(function (action) {return action[0] === name;})[0];}).filter(Boolean);
          actions.forEach(function (action) {
            var link = doc.createElement('a'); link.className = 'action ' + action[0];
            link.textContent = action[1]; link.href = '#'; buttons.appendChild(link);
          });
          // Custom Button is already in the markup, ahead of the injected ones.
          if (order) order.forEach(function (name) {
            var node = Array.prototype.filter.call(buttons.children, function (child) {return child.classList.contains(name);})[0];
            if (node) buttons.appendChild(node);
          });
        });
      } else infoBox.textContent = 'Loading store details…';
      root.appendChild(stage);
    }
    doc.body.replaceChildren(root);
    if (section === 'infobox' && models.infobox) decorateNative(doc, 'infobox', models.infobox, ['directions', 'website', 'zoom']);
    $('.asl-builder-preview-heading-text').text(title.textContent);
    $(doc).find('[data-asl-structure-field]').removeClass('asl-structure-selected').filter('[data-asl-structure-field="' + selected + '"]').addClass('asl-structure-selected');
  }
  function render() {
    if (!$pane) return;
    var current = model();
    if (!current) return;
    syncTitleBox(current);
    var groups = liGroups(current);
    var titleBox = usesTitleBox();
    var rows = '', group = '';
    current.fields.forEach(function (item, index) {
      var liGroup = groups && groups[item.type];
      var isGrouped = liGroup !== undefined;
      // A field that's genuinely a member of a shared-markup list (e.g.
      // Template 3's Website link, itself an <li> in the address/phone/email
      // list) belongs to that list's badge, not a separate Actions (CTA) one.
      var isLockedAction = isAction(item.type) && !isGrouped;
      var isBoxed = titleBox && inTitleBox(item);
      var listKey = section + ':' + liGroup, isListCollapsed = isGrouped && !!listCollapsed[listKey];
      var nextGroup = isBoxed ? 'titlebox' : isLockedAction ? 'actions' : isGrouped ? 'list:' + liGroup : 'content';
      if (group !== nextGroup) {
        if (isBoxed) rows += '<li class="asl-structure-group" data-group="titlebox" role="button" tabindex="0" aria-expanded="' + !titleBoxCollapsed + '" title="Drop elements here to show them under the Store Title, beside the logo.">' + ico('titlebox') + '<span>Title Box</span>' + ico('chevron') + '</li>';
        else if (isLockedAction) rows += '<li class="asl-structure-group" data-group="actions" role="button" tabindex="0" aria-expanded="' + !actionsCollapsed + '">' + ico('zap') + '<span>Actions (CTA)</span>' + ico('chevron') + '</li>';
        // Always "Address List" regardless of which field currently sits
        // first in the group — definitions[item.type][0] changes as that
        // field gets reordered (Address, Phone, Email, ...), which made the
        // header itself look like it kept renaming on every drag.
        else if (isGrouped) rows += '<li class="asl-structure-group" data-group="list" data-list-key="' + esc(listKey) + '" role="button" tabindex="0" aria-expanded="' + !isListCollapsed + '" title="These fields share one list in this template, so they can only be reordered among each other.">' + ico('list') + '<span>Address List</span>' + ico('chevron') + '</li>';
        else rows += '<li class="asl-structure-group" data-group="content">Content</li>';
        group = nextGroup;
      }
      rows += '<li class="asl-structure-row' + (index === selected ? ' is-selected' : '') + (isPinned(item) ? ' is-image-slot' : '') + (isLockedAction ? ' is-action' : '') + (isGrouped ? ' is-grouped' : '') + (isBoxed ? ' is-titlebox' : '') + '"' + ((isLockedAction && actionsCollapsed) || isListCollapsed || (isBoxed && titleBoxCollapsed) ? ' hidden' : '') + ' data-index="' + index + '"><span class="asl-structure-grip" title="Drag to reorder">' + ico('grip') + '</span><button type="button" data-select="' + index + '">' + ico(definitions[item.type][1]) + '<span>' + esc(item.label) + '</span></button><button type="button" data-move="-1" data-index="' + index + '" aria-label="Move up">↑</button><button type="button" data-move="1" data-index="' + index + '" aria-label="Move down">↓</button><button type="button" data-toggle="' + index + '" aria-label="' + (item.visible ? 'Hide ' : 'Show ') + esc(item.label) + '" aria-pressed="' + item.visible + '"><span class="dashicons dashicons-' + (item.visible ? 'visibility' : 'hidden') + '"></span></button><button type="button" data-remove-index="' + index + '" aria-label="Remove ' + esc(item.label) + '">' + ico('trash') + '</button></li>';
    });
    $pane.find('[data-structure-rows]').html(rows).sortable({items: '.asl-structure-row:not(.is-image-slot)', handle: '.asl-structure-grip', axis: 'y', update: function (event, ui) {
      var previous = current.fields.slice(), item = previous[selected];
      var candidate = $(this).children('.asl-structure-row').map(function () {return previous[Number(this.dataset.index)];}).get();
      if (violatesTitleLock(candidate)) {
        if (message) message('Nothing can be moved above the Store Title.', 'error');
        render();
        return;
      }
      if (violatesFixedPosition(candidate)) {
        if (message) message('This field\'s position is fixed in this template.', 'error');
        render();
        return;
      }
      if (violatesActionsLast(candidate)) {
        if (message) message('Nothing can be placed below the Actions (CTA) in this template.', 'error');
        render();
        return;
      }
      if (!isValidOrder(candidate, liGroups(current))) {
        if (message) message('This field can only be reordered within its own list.', 'error');
        render();
        return;
      }
      // Title Box membership follows where the row was dropped: directly
      // below the title or another boxed row joins the box; anywhere else
      // (including just below a group header) leaves it.
      var moved = ui && ui.item && previous[Number(ui.item[0].dataset.index)];
      if (titleBox && moved) {
        var above = ui.item.prev();
        var aboveItem = above.hasClass('asl-structure-row') ? previous[Number(above[0].dataset.index)] : null;
        moved.titleBox = !!aboveItem && inTitleBox(aboveItem) && canJoinTitleBox(moved, current);
      }
      current.fields = candidate;
      selected = current.fields.indexOf(item); edit(); inspect();
    }});
    renderElements(current);
    $pane.find('[data-add-field]').html('<option value="">+ Add element…</option>' + Object.keys(definitions).filter(function (type) {
      return !(section === 'list' && type === 'zoom') && (type === 'text' || !current.fields.some(function (item) {return item.type === type;}));
    }).map(function (type) {return '<option value="' + type + '">' + definitions[type][0] + '</option>';}).join(''));
    $pane.find('[data-structure-state]').text(current.pending ? 'Loading template structure…' : current.dirty ? 'Unsaved layout changes' : 'Layout loaded · live store data');
    $('[data-save-layout]').prop('disabled', saving || !changed());
     $('[data-structure-section]').prop('disabled', !models.list || !models.infobox);
    highlight();
    if (active) syncBuilderPreview();
  }
  // Whether this field's own markup in the template has an icon (<i>) that
  // "Show icon" could remove. Mirrors detectFields' icon lookup, but never
  // climbs to the store's own <li class="sl-item">.
  // The locator's InfoBox Layout setting (0 = logo beside the content,
  // 1 = banner logo on top, 2 = no logo), read from the live preview.
  function infoboxLayout() {
    try {
      var config = document.getElementById('asl-live-preview').contentWindow.asl_configuration || {};
      return String(config.infobox_layout || '0');
    } catch (_) {return '0';}
  }
  // Left/right of the logo in the template's own markup (same rules as detectFields).
  function nativeImagePosition() {
    var current = model(), selectors = nativeSelectors[section];
    if (!current || !current.nativeSource || !selectors) return 'right';
    var source = document.createElement('div');
    source.innerHTML = current.nativeSource.replace(/<!--ASL-UI-STRUCTURE-0:[\s\S]*?-->/g, '');
    var node = source.querySelector(selectors.image);
    if (!node) return 'right';
    var sideLogo = section === 'infobox' && source.querySelector('.img_box'), sideAddress = sideLogo && source.querySelector(selectors.address);
    if (sideLogo && sideAddress) return (sideLogo.compareDocumentPosition(sideAddress) & 4) ? 'left' : 'right';
    var title = source.querySelector(selectors.title);
    return title && (node.compareDocumentPosition(title) & 4) ? 'left' : 'right';
  }
  function hasNativeIcon(item) {
    var current = model(), selector = nativeSelectors[section] && nativeSelectors[section][item.type];
    if (!current || !current.nativeSource || !selector) return true;
    var source = document.createElement('div');
    source.innerHTML = current.nativeSource.replace(/<!--ASL-UI-STRUCTURE-0:[\s\S]*?-->/g, '');
    var node = source.querySelector(selector);
    if (!node) return false;
    var row = section === 'infobox' ? node.closest('.info-addr-inner') : node.closest('li');
    if (row && row.classList.contains('sl-item')) row = null;
    if (section === 'list' && (item.type === 'directions' || item.type === 'website') && isCtaField(item)) row = null;
    return !!(row || node).querySelector('i');
  }
  function inspect() {
    var item = model() && model().fields[selected];
    if (!item) {$inspector.html('<h4>Select an element</h4><p>Add or select an element to edit its settings.</p>'); return;}
    function check(key, label) {return '<label class="asl-structure-check">' + label + '<input type="checkbox" data-property="' + key + '"' + (item[key] ? ' checked' : '') + '></label>';}
    function options(key, values) {return '<select data-property="' + key + '">' + values.map(function (pair) {return '<option value="' + pair[0] + '"' + (item[key] === pair[0] ? ' selected' : '') + '>' + pair[1] + '</option>';}).join('') + '</select>';}
    // asl-mobile-back: under 1300px Inspector overlays Template Structure
    // (see the max-width:1299px rules in ui-customizer.css) — this is the
    // way back. It's a real flex child of the h4 so it centers against
    // whatever that heading's actual height ends up being (it varies, see
    // the min-height:70px rule), not a guessed fixed offset.
    var heading = '<h4>' + ico(definitions[item.type][1]) + esc(definitions[item.type][0]) + '<button type="button" class="asl-mobile-back" aria-label="Back to Template Structure" title="Back to Template Structure">&times;</button></h4>';
    function space(key) {
      // 0/6 (10/14 for text/custom) is the baseline every field gets at
      // creation, not a deliberate choice — show it as "Default" like Font
      // Size does, so the dropdown only reads as a real px value once the
      // user actually picks one.
      var baseline = field(item.type)[key];
      var values = spacings.indexOf(item[key]) < 0 && item[key] !== baseline ? spacings.concat(item[key]).sort(function (a, b) {return a - b;}) : spacings;
      return '<select data-property="' + key + '">' + values.map(function (value) {return '<option value="' + value + '"' + (item[key] === value ? ' selected' : '') + '>' + (value === baseline ? 'Default' : value + ' px') + '</option>';}).join('') + '</select>';
    }
    // Spacing with only the sides that actually move the element (see the
    // per-type rules below); no sides at all renders nothing.
    function spacingFor(top, bottom) {
      if (!top && !bottom) return '';
      return '<div class="asl-inspector-section asl-inspector-spacing"><strong>Spacing</strong><div class="asl-structure-spacing">' + (top ? '<label>Top' + space('top') + '</label>' : '') + (bottom ? '<label>Bottom' + space('bottom') + '</label>' : '') + '</div></div>';
    }
    var spacing = spacingFor(true, true);
    // Show icon only where the template's own markup has an icon to hide.
    var iconCheck = hasNativeIcon(item) ? check('icon','Show icon') : '';
    if (item.type === 'image') {
      // Left/right only moves the logo in these Store Lists; spacing never
      // reaches it (compile puts no style on the logo), so neither is offered elsewhere.
      // InfoBox (Templates 0-4): only InfoBox Layout 0 shows the logo beside
      // the content (.img_box); Layout 1 shows it as a banner on top and
      // Layout 2 shows none, so left/right means nothing there.
      var movableLogo = section === 'list' ? ['template-0', 'template-1', 'template-6'].indexOf(currentTemplate) >= 0 : ['template-0', 'template-1', 'template-2', 'template-3', 'template-4'].indexOf(currentTemplate) >= 0 && infoboxLayout() === '0';
      $inspector.html(heading + (movableLogo ? '<div class="asl-inspector-section"><strong>Image position</strong>' + options('position', [['left','Left of content'],['right','Right of content']]) + '<p>The logo stays beside the content.</p></div>' : '') + check('visible','Visible') + '<button type="button" data-remove-field>Remove from layout</button>'); return;
    }
    // Social Icons, Distance, Categories and Rating all use the theme's own
    // styling — alignment, color, font size and a text label don't apply to
    // them, so only offer what actually does anything: spacing, visibility
    // and removal.
    if (['social', 'distance', 'categories', 'rating'].indexOf(item.type) >= 0) {
      // Social Icons is a bare {{:social_icons}} token (nothing to put a style
      // on); Rating's bottom margin and the InfoBox Distance's top margin
      // never change the layout.
      var sides = {social: [false, false], rating: [true, false], distance: section === 'infobox' ? [false, true] : [true, true], categories: [true, true]}[item.type];
      $inspector.html(heading + spacingFor(sides[0], sides[1]) + check('visible','Visible') + '<button type="button" data-remove-field>Remove from layout</button>'); return;
    }
    // CTA buttons (not Template 3's Website link, which is an address-list
    // row): alignment and a field label don't apply to a button, so offer
    // its own colors, size, spacing and link behaviour instead.
    if (['directions', 'website', 'custom', 'zoom'].indexOf(item.type) >= 0 && isCtaField(item)) {
      var colorInput = function (property, label, fallback) {
        return '<label>' + label + '<div class="asl-inspector-color"><input type="color" data-property="' + property + '" aria-label="' + label + '" value="' + esc(item[property] || fallback) + '"><input type="text" data-property="' + property + '" pattern="#[0-9a-fA-F]{6}|" maxlength="7" value="' + esc(item[property]) + '" placeholder="' + (item[property] ? esc(item[property]) : 'Default') + '"></div></label>';
      };
      var btnSizes = [['','Default']].concat(legacySizes[item.size] ? [[item.size, legacySizes[item.size]]] : [], fontSizes.map(function (size) {return [size, size.replace('px', ' px')];}));
      var btnText = item.type === 'custom' ? '<label>Text<input type="text" data-property="text" maxlength="40" value="' + esc(item.text) + '"></label><label>Link Source<select data-property="linkField"><option value="website"' + (item.linkField === 'website' ? ' selected' : '') + '>Website</option>' + customFields().map(function (f) {return '<option value="' + esc(f.name) + '"' + (item.linkField === f.name ? ' selected' : '') + '>' + esc(f.label) + '</option>';}).join('') + '</select></label>' : '';
      // The InfoBox's Directions/Website/Zoom are injected at runtime, so
      // margins and the link target set here never reach them; Custom Button
      // sits in a button row where only its top margin shows.
      var injected = section === 'infobox' && item.type !== 'custom';
      var btnSpacing = injected ? '' : spacingFor(true, item.type !== 'custom');
      var btnLink = item.type === 'zoom' || injected ? '' : '<div class="asl-inspector-section"><strong>Open Link</strong><div class="asl-inspector-choice" role="group" aria-label="Open link">' + [['new','New Tab'],['same','Same Tab']].map(function (pair) {return '<button type="button" data-open-link="' + pair[0] + '" aria-pressed="' + (item.openLink === pair[0]) + '">' + esc(pair[1]) + '</button>';}).join('') + '</div></div>';
      var btnIcon = section === 'list' && item.type !== 'custom' && item.type !== 'zoom' ? iconCheck : '';
      $inspector.html(heading + btnText + colorInput('bg', 'Background Color', $('#asl-action-btn-bg').val() || '#002e5f') + colorInput('color', 'Text Color', $('#asl-action-btn-color').val() || '#ffffff') + '<label>Font Size' + options('size', btnSizes) + '</label>' + btnSpacing + btnLink + btnIcon + check('visible','Visible') + '<button type="button" class="asl-use-theme" data-use-theme>Use template styling</button><button type="button" data-remove-field>Remove from layout</button>');
      return;
    }
    // One row of the address list can't sensibly be aligned on its own (and
    // its flex layout ignores it anyway) — only free-standing text gets it.
    var rowGroups = liGroups(model());
    var align = (rowGroups && rowGroups[item.type] !== undefined) || item.type === 'hours' ? '' : '<strong>Text Alignment</strong><div class="asl-inspector-align">' + ['left','center','right'].map(function (value) {return '<button type="button" data-align="' + value + '" aria-label="Align ' + value + '" aria-pressed="' + (item.align === value) + '">' + ico(value) + '</button>';}).join('') + '</div>';
    var color = item.color || $('#asl-color-text').val() || '#333333';
    var sizes = [['','Default']].concat(legacySizes[item.size] ? [[item.size, legacySizes[item.size]]] : [], fontSizes.map(function (size) {return [size, size.replace('px', ' px')];}));
    // Custom Button's text is a button label, not a paragraph — a short
    // single-line input matches that, unlike Custom Text's textarea.
    var text = item.type === 'text' ? '<label>Text<textarea data-property="text" maxlength="500">' + esc(item.text) + '</textarea></label>'
      : item.type === 'custom' ? '<label>Text<input type="text" data-property="text" maxlength="40" value="' + esc(item.text) + '"></label>' : '';
    if (item.type === 'custom') {
      var fields = customFields();
      text += '<label>Link Source<select data-property="linkField"><option value="website"' + (item.linkField === 'website' ? ' selected' : '') + '>Website</option>' + fields.map(function (f) {return '<option value="' + esc(f.name) + '"' + (item.linkField === f.name ? ' selected' : '') + '>' + esc(f.label) + '</option>';}).join('') + '</select></label>';
    }
    var icon = ['address','phone','email','hours','distance'].indexOf(item.type) >= 0 || section === 'list' && ['directions','website'].indexOf(item.type) >= 0 ? iconCheck : '';
    var openLink = ['directions','website','custom'].indexOf(item.type) >= 0 ? '<div class="asl-inspector-section"><strong>Open Link</strong><div class="asl-inspector-choice" role="group" aria-label="Open link">' + [['new','New Tab'],['same','Same Tab']].map(function (pair) {return '<button type="button" data-open-link="' + pair[0] + '" aria-pressed="' + (item.openLink === pair[0]) + '">' + esc(pair[1]) + '</button>';}).join('') + '</div></div>' : '';
    $inspector.html(heading + text + align + '<label>Text Color<div class="asl-inspector-color"><input type="color" data-property="color" aria-label="Text color" value="' + esc(color) + '"><input type="text" data-property="color" pattern="#[0-9a-fA-F]{6}|" maxlength="7" value="' + esc(item.color) + '" placeholder="' + (item.color ? esc(color) : 'Default') + '"></div></label><label>Font Size' + options('size',sizes) + '</label>' + spacing + openLink + '<details class="asl-inspector-advanced"><summary>Advanced</summary><label>Field label<input data-property="label" maxlength="80" value="' + esc(item.label) + '"></label>' + check('showLabel','Display label') + check('visible','Visible') + icon + '<button type="button" class="asl-use-theme" data-use-theme>Use template styling</button><button type="button" data-remove-field>Remove from layout</button></details>');
  }
  function edit() {delete model().resetMarkup; model().dirty = true; model().generated = true; render(); clearTimeout(timer); timer = setTimeout(applyPreview, 100);}
  function highlight() {
    if (!previewDoc) return;
    $(previewDoc).find('[data-asl-structure-field]').removeClass('asl-structure-selected');
    if (active) $(previewDoc).find((section === 'list' ? '.sl-item ' : '.infoWindow ') + '[data-asl-structure-field="' + selected + '"]').addClass('asl-structure-selected');
  }
  // Logo, Description, Website Button and (Store List only) Hours/Categories
  // can all be switched off site-wide (hide_logo/additional_info/slug_link/
  // hide_hours/show_categories) while the template's own markup for them
  // stays put — site/data-source.js stashes what each would actually be on
  // an inert "__preview*" property precisely so the Builder can preview them
  // here without ever touching the real property the public-facing render
  // reads, which keeps the live site hiding them exactly as before. Opening
  // Hours/Store Status in the InfoBox are deliberately NOT included here —
  // there, visibility is purely about whether the template has matching
  // markup at all (handled by the `lockable` map in renderElements), not
  // about this setting, so this preview-only fallback doesn't apply.
  var previewFallbacks = {
    image: [['path', '__previewPath']],
    description: [['description', '__previewDescription']],
    website: [['link', '__previewLink']],
    hours: [['open_hours', '__previewHours'], ['days_str', '__previewDaysStr']],
    // When Categories is off, data-source.js leaves row.categories as its
    // original raw "900001,900002" id string instead of replacing it with
    // the rendered array — still truthy, so this needs its own check rather
    // than the plain "falsy means missing" rule every other field uses here.
    categories: [['categories', '__previewCategories', function (value) {return !Array.isArray(value);}], ['c_names', '__previewCNames']]
  };
  function previewProps(props, fields, part) {
    if (!props || !fields) return props;
    var types = part === 'list' ? ['image', 'description', 'website', 'hours', 'categories'] : ['image', 'description', 'categories'];
    var clone = null;
    types.forEach(function (type) {
      var item = fields.filter(function (f) {return f.type === type;})[0];
      if (!item || !item.visible) return;
      previewFallbacks[type].forEach(function (pair) {
        var real = pair[0], shadow = pair[1], isMissing = pair[2] || function (value) {return !value;};
        if (!isMissing(props[real]) || props[shadow] == null || props[shadow] === '') return;
        if (!clone) clone = $.extend({}, props);
        clone[real] = props[shadow];
      });
    });
    // Custom Button is gated on its link field ({{if field}}), so stores
    // without that field hide it — right for the live site and for the
    // Builder's Live data, but in Dummy data the button must always show so
    // it can be styled whatever Link Source is picked. Preview-only copy.
    if (isDummyPreview()) fields.forEach(function (item) {
      if (item.type !== 'custom' || !item.visible || !item.linkField || props[item.linkField]) return;
      if (!clone) clone = $.extend({}, props);
      clone[item.linkField] = '#';
    });
    return clone || props;
  }
  // Builder preview running on Dummy data (the Live/Dummy toggle).
  function isDummyPreview() {
    try {
      var remote = document.getElementById('asl-live-preview').contentWindow.ASL_REMOTE || {};
      return remote.preview_data === 'dummy';
    } catch (_) {return false;}
  }
  // The InfoBox's own render call (getcontent_ -> tmpl.render(store.props_))
  // is inside the real site engine, not something applyPreview() calls
  // directly — briefly swap the store's props_ for the fallback-adjusted
  // clone around that one synchronous call, then always restore the real
  // object straight after, so nothing else reading store.props_ (the map
  // marker, the list row, a later highlight) ever sees the adjusted copy.
  function withPreviewProps(store, fields, part, fn) {
    var original = store.props_, adjusted = previewProps(original, fields, part);
    if (adjusted !== original) store.props_ = adjusted;
    try {fn();} finally {store.props_ = original;}
  }
  function decorateNative(doc, part, current, onlyTypes) {
    var selectors = part === 'list' ? {
      title: '.sl-addr-list-title', image: '.sl-logo-cont', address: '.sl-addr', email: '.sl-email',
      phone: '.sl-phone', status: '.sl-store-status', hours: '.sl-hours', categories: '.sl-categories',
      description: '.sl-desc', distance: '.sl-miles', directions: '.s-direction', website: '.s-visit-website'
    } : {
      title: 'h3', image: '.img_box', address: '.sl-tag', email: 'a[href^="mailto:"]', phone: 'a[href^="tel:"]',
      hours: '.txt-hours', description: '.short-desc', directions: '.directions', website: '.a-website', zoom: '.zoomhere'
    };
    current.fields.forEach(function (item, index) {
      if (!selectors[item.type]) return;
      if (onlyTypes && onlyTypes.indexOf(item.type) < 0) return;
      $(doc).find((part === 'list' ? '.sl-item ' : '.infoWindow ') + selectors[item.type]).each(function () {
        this.dataset.aslStructureField = index;
      });
    });
  }
  // The live preview iframe reloads separately (and slower) than this
  // module's own template-switch request, so right after switching templates
  // its document can briefly still be the previous template's. Used by both
  // applyPreview (to skip syncing until the iframe catches up — its own
  // 'load' handler re-runs this once it does) and syncBuilderPreview (so
  // switching straight to the Builder tab during that window, which renders
  // immediately off whatever previewDoc currently holds instead of waiting
  // for applyPreview, can't clone the wrong template's markup into it).
  function previewMatchesTemplate(win) {
    // A detached document (iframe mid-reload) has no window yet.
    if (!win) return false;
    try {
      var expected = currentTemplate.replace(/^template-/, '');
      var actual = new URL(win.location.href).searchParams.get('template');
      return actual === null || actual === expected;
    } catch (_) {return true;}
  }
  function applyPreview() {
    var frame = document.getElementById('asl-live-preview'), win = frame.contentWindow;
    try {
      var doc = frame.contentDocument, jq = win.jQuery;
      if (!doc || !jq || !jq.templates || !doc.getElementById('asl-storelocator')) return;
      if (!previewMatchesTemplate(win)) return;
      if (previewDoc !== doc) {
        if (observer) observer.disconnect();
        previewDoc = doc;
        var style = doc.createElement('style');
        style.textContent = '.asl-structure-selected{outline:1px dashed #0866ff;outline-offset:2px}';
        doc.head.appendChild(style);
        doc.addEventListener('click', function (event) {
          if (!active) return;
          var target = event.target.closest('[data-asl-structure-field]');
          if (!target) return;
          var part = $(target).closest('.sl-item').length ? 'list' : 'infobox';
          if (part !== section) {section = part; $('[data-structure-section]').val(part);}
          selected = Number(target.dataset.aslStructureField); setMobilePanel('inspector'); render(); inspect();
          // Select fields without starting navigation while editing.
          event.preventDefault(); event.stopImmediatePropagation();
        }, true);
        observer = new MutationObserver(function (mutations) {
          if (mutations.some(function (mutation) {return mutation.addedNodes.length && Array.prototype.some.call(mutation.addedNodes, function (node) {return node.nodeType === 1 && (node.matches('.sl-item,.infoWindow') || node.querySelector('.sl-item,.infoWindow'));});})) {
            clearTimeout(timer); timer = setTimeout(applyPreview, 60);
          }
        });
        observer.observe(doc.getElementById('asl-storelocator'), {childList: true, subtree: true});
      }
      Object.keys(models).forEach(function (part) {
        var current = models[part];
        if (current.pending && doc.querySelector('li.sl-item')) {
          current.fields = detectFields(current.original, part, doc);
          current.initialFields = current.fields.map(function (item) {return $.extend({}, item);});
          current.pending = false;
          if (part === section) {selected = 0; render(); inspect();}
        }
        if (!current.generated) {decorateNative(doc, part, current); return;}
        var markup = resolvePreviewMarkup(html(part), win);
        var compiled = jq.templates(markup);
        if (part === 'list') {
          win.asl_tmpl_list_item = compiled;
          jq(doc).find('li.sl-item').each(function () {
            if (!this.store || this.dataset.aslStructureMarkup === markup) return;
            var rendered = jq(compiled.render(previewProps(this.store.props_, current.fields, 'list')));
            // Retain the row's store reference and delegated event/cache identity.
            this.innerHTML = rendered.filter('.sl-item').html();
            this.dataset.aslStructureMarkup = markup;
            this.store.content_ = null;
          });
        } else {
          win.asl_too_tip_tmpl = compiled;
          if (win.aslStructureInfoMarkup !== markup && win.asl_view) {
            win.aslStructureInfoMarkup = markup;
            var store = win.asl_view.get('selectedStore');
            if (store) {
              withPreviewProps(store, current.fields, 'infobox', function () {
                win.asl_view.highlight(null);
                win.asl_view.highlight(store);
              });
            }
          }
        }
        // compile() already stamped every field type it knows how to find a
        // node for (see its own data-asl-structure-field handling); redoing
        // that here with this function's cruder, icon-less selectors would
        // just clobber it. Only Directions/Website/Zoom in the InfoBox have
        // no class for compile() to match them by at all, so fill in just
        // those gaps here instead of the whole field list.
        decorateNative(doc, part, current, part === 'infobox' ? ['directions', 'website', 'zoom'] : []);
      });
      if (active && section === 'infobox' && win.asl_view && !win.asl_view.get('selectedStore')) {
        var firstRow = doc.querySelector('li.sl-item');
        if (firstRow && firstRow.store && models.infobox) {
          withPreviewProps(firstRow.store, models.infobox.fields, 'infobox', function () {win.asl_view.highlight(firstRow.store);});
        }
      }
      highlight();
      syncBuilderPreview();
    } catch (error) {if (message) message('Layout preview could not update: ' + error.message, 'error');}
  }
  function openInfo() {
    applyPreview();
    var doc = document.getElementById('asl-live-preview').contentDocument;
    var row = doc && doc.querySelector('.sl-item.highlighted, li.sl-item');
    if (row) row.click();
  }
  // openInfo() clicks a row to select/highlight a store for the InfoBox
  // preview — real frontend state on the shared live-preview document, not
  // something scoped to the Builder. Switching the Layout dropdown back to
  // Store List left that row's .highlighted class (and its red border/grey
  // background) in place, which the next syncBuilderPreview() clone then
  // carried into the Store List preview along with it.
  function closeInfo() {
    var doc = document.getElementById('asl-live-preview').contentDocument;
    var win = doc && doc.defaultView;
    if (win && win.asl_view && win.asl_view.get('selectedStore')) win.asl_view.highlight(null);
  }
  function bind() {
    $elements.off('.aslBuilder').on('click.aslBuilder', '[data-add-element]', function () {addElement(this.dataset.addElement);});
    $elements.on('click.aslBuilder', '.asl-elements-toggle', function () {setElementsCollapsed(!elementsCollapsed); setMobilePanel(elementsCollapsed ? 'structure' : 'elements');});
    $elements.on('dragstart.aslBuilder', '[data-add-element]', function (event) {
      event.originalEvent.dataTransfer.setData('text/asl-element', this.dataset.addElement);
      event.originalEvent.dataTransfer.effectAllowed = 'copy';
    });
    $pane.on('dragover', '[data-structure-rows],.asl-builder-drop', function (event) {event.preventDefault();});
    $pane.on('drop', '[data-structure-rows],.asl-builder-drop', function (event) {
      event.preventDefault();
      event.stopPropagation();
      addElement(event.originalEvent.dataTransfer.getData('text/asl-element'));
    });
    $pane.on('click', '[data-remove-index]', function () {model().fields.splice(Number(this.dataset.removeIndex), 1); selected = Math.min(selected, model().fields.length - 1); edit(); inspect();});
    $('#asl-ui-customizer').off('change.aslBuilderSection').on('change.aslBuilderSection', '[data-structure-section]', function () {section = this.value; selected = 0; if (section !== 'infobox') closeInfo(); render(); inspect(); if (section === 'infobox') openInfo();});
    $pane.on('click keydown', '.asl-structure-group[data-group=actions]', function (event) {
      if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault(); actionsCollapsed = !actionsCollapsed; render();
    });
    $pane.on('click keydown', '.asl-structure-group[data-group=titlebox]', function (event) {
      if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault(); titleBoxCollapsed = !titleBoxCollapsed; render();
    });
    $pane.on('click keydown', '.asl-structure-group[data-group=list]', function (event) {
      if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      var key = this.dataset.listKey;
      listCollapsed[key] = !listCollapsed[key];
      render();
    });
    $pane.on('click', '[data-select]', function () {selected = Number(this.dataset.select); setElementsCollapsed(true); setMobilePanel('inspector'); render(); inspect();});
    $pane.on('click', '[data-toggle]', function () {var item = model().fields[Number(this.dataset.toggle)]; item.visible = !item.visible; edit(); inspect();});
    $pane.on('click', '[data-move]', function () {
      var current = model(), index = Number(this.dataset.index), next = index + Number(this.dataset.move), fields = current.fields;
      // At the Title Box edge, the first press only crosses the box boundary
      // (↓ leaves it, ↑ joins it); the next press then actually moves the row.
      if (usesTitleBox()) {
        var moving = fields[index];
        if (next > index && moving.titleBox && !(fields[next] && fields[next].titleBox)) {moving.titleBox = false; selected = index; edit(); inspect(); return;}
        if (next < index && !inTitleBox(moving) && fields[next] && inTitleBox(fields[next]) && canJoinTitleBox(moving, current)) {moving.titleBox = true; selected = index; edit(); inspect(); return;}
      }
      if (next < 0 || next >= fields.length) return;
      var candidate = fields.slice();
      candidate.splice(next, 0, candidate.splice(index, 1)[0]);
      if (violatesTitleLock(candidate)) {
        if (message) message('Nothing can be moved above the Store Title.', 'error');
        return;
      }
      if (violatesFixedPosition(candidate)) {
        if (message) message('This field\'s position is fixed in this template.', 'error');
        return;
      }
      if (violatesActionsLast(candidate)) {
        if (message) message('Nothing can be placed below the Actions (CTA) in this template.', 'error');
        return;
      }
      if (!isValidOrder(candidate, liGroups(current))) {
        if (message) message('This field can only be reordered within its own list.', 'error');
        return;
      }
      current.fields = candidate; selected = next; edit(); inspect();
    });
    $pane.on('change', '[data-add-field]', function () {addElement(this.value);});
    $inspector.off('.aslStructure').on('click.aslStructure', '[data-use-theme]', function () {var item = model().fields[selected];item.color = '';item.bg = '';item.size = '';edit();inspect();}).on('click.aslStructure', '[data-align]', function () {model().fields[selected].align = this.dataset.align; edit(); inspect();}).on('click.aslStructure', '[data-open-link]', function () {model().fields[selected].openLink = this.dataset.openLink; edit(); inspect();}).on('input.aslStructure change.aslStructure', '[data-property]', function () {
      if (!this.checkValidity()) return;
      if (this.type === 'radio' && !this.checked) return;
      if (this.dataset.property === 'color' || this.dataset.property === 'bg') $inspector.find('[data-property=' + this.dataset.property + ']').not(this).val(this.value);
      var item = model().fields[selected]; item[this.dataset.property] = this.type === 'checkbox' ? this.checked : this.value;
      model().fields[selected] = normalize(item); edit();
    }).on('click.aslStructure', '[data-remove-field]', function () {model().fields.splice(selected, 1); selected = Math.max(0, selected - 1); edit(); inspect();});
    // Save Layout/Reset Layout now live in the toolbar (outside $pane, so
    // the Builder tab can show them in place of Save Settings/Reset
    // Template) — delegate from the one element that's never torn down
    // and rebuilt the way $pane is on every template switch, namespaced so
    // re-running bind() on the next load() doesn't stack a second handler.
    $('#asl-ui-customizer').off('click.aslBuilderLayout').on('click.aslBuilderLayout', '[data-save-layout]', function () {
      if (saving) return;
      saving = true;
      $('#btn-asl-load_uitemp,#btn-asl-reset_uitemp,#asl-ui-template').prop('disabled', true);
      render();
      var queue = Object.keys(models).filter(function (key) {return models[key].dirty;});
      function next() {
        if (!queue.length) {finish(); message('List and InfoBox layout changes saved.'); return;}
        var part = queue.shift(), current = models[part], markup = html(part);
        request('save_custom_template', {template: currentTemplate, section: part, html: markup}).done(function (response) {
          if (!response.success) {finish(); message(response.error || 'Layout could not be saved.', 'error'); return;}
          if (html(part) === markup) {current.original = markup; current.dirty = false;}
          next();
        }).fail(function () {finish(); message('Layout could not be saved. Your edits are still available.', 'error');});
      }
      function finish() {saving = false; $('#btn-asl-load_uitemp,#btn-asl-reset_uitemp,#asl-ui-template').prop('disabled', false); render();}
      next();
    });
    $('#asl-ui-customizer').on('click.aslBuilderLayout', '[data-reset-layout]', function () {
      if (saving || !model() || model().pending || this.disabled) return;
      if (!window.confirm('Reset this section to the default field layout? Use Save Layout to apply.')) return;
      var part = section, current = model(), $button = $(this);
      $button.prop('disabled', true).attr('aria-busy', 'true').text('Resetting…');
      request('reset_custom_template', {template: currentTemplate, section: part}).done(function (response) {
        if (models[part] !== current) return;
        if (!response.success || !response.html) {message(response.error || 'Unable to reset the layout.', 'error'); return;}
        try {
          var doc = document.getElementById('asl-live-preview').contentDocument;
          var win = doc.defaultView, template = win.jQuery.templates(resolvePreviewMarkup(response.html, win));
          var defaults = document.createElement('div');
          // Render the original template against data, rather than inspecting
          // edited rows where the removed fields no longer exist.
          doc.querySelectorAll('li.sl-item').forEach(function (row) {
            if (!row.store) return;
            var item = document.createElement('li'), props = row.store.props_;
            item.className = 'sl-item'; item.innerHTML = template.render(props);
            item.store = {props_: props, getInfoWindowContent: function () {return template.render(props);}};
            defaults.appendChild(item);
          });
          current.fields = detectFields(response.html, part, defaults);
          current.resetMarkup = response.html;
          current.nativeSource = window.ASLNativeTemplate.augmentSource(response.html, part, currentTemplate);
          current.dirty = true; current.generated = true;
          if (section === part) selected = 0;
          render(); inspect(); applyPreview();
          message('Original layout restored. Use Save Layout to apply it.');
        } catch (error) {message('Unable to reset the layout: ' + error.message, 'error');}
      }).fail(function () {message('Unable to reset the layout. Please try again.', 'error');})
        .always(function () {$button.prop('disabled', false).removeAttr('aria-busy').text('Reset Layout');});
    });
    $pane.on('click', '[data-open-info]', openInfo);
  }
  window.ASLUIStructure = {
    changed: changed,
    activate: function (enabled) {
      active = enabled;
      if (enabled) {setElementsCollapsed(false); setMobilePanel('elements');}
      $('#asl-ui-customizer .asl-customizer__workspace').toggleClass('is-structure-open', enabled).toggleClass('is-elements-collapsed', enabled && elementsCollapsed);
      $('#asl-structure-inspector').prop('hidden', !enabled);
      if (enabled) {render(); inspect(); applyPreview();}
      else highlight();
      $('#asl-builder-elements,.asl-builder-layout-control,.asl-builder-guide,.asl-builder-preview-heading').prop('hidden', !enabled);
      $('#asl-ui-customizer').toggleClass('is-builder-active', enabled);
      $('#asl-builder-preview').prop('hidden', !enabled);
      // Save Settings/Reset Template apply colors and locator settings, not
      // the field structure — swap them out for Save Layout/Reset Layout
      // only while the Builder tab itself is open.
      $('#btn-asl-save_uitemp,#btn-asl-reset_uitemp').prop('hidden', enabled);
      $('#btn-asl-builder-save,#btn-asl-builder-reset').prop('hidden', !enabled);
    },
    load: function (template, $fields, api, notify) {
      var token = ++generation; models = {}; selected = 8; section = 'list'; request = api; message = notify;
      if (observer) observer.disconnect(); previewDoc = null;
      $inspector = $('#asl-structure-inspector');
      $elements = $('#asl-builder-elements');
      if (['template-0', 'template-1', 'template-2', 'template-3', 'template-4', 'template-5', 'template-6', 'template-7', 'template-list', 'template-list-2'].indexOf(template) < 0) return;
      currentTemplate = template;
      // Template 6 and Template List render their card horizontally (image
      // beside content, or content beside Actions/Distance) instead of the
      // stacked vertical card every other template uses — that layout needs
      // real width to show properly, so the Preview column gets extra room
      // taken from the others (see the .asl-wide-preview rule in
      // ui-customizer.css) only while editing one of these two templates.
      $('.asl-customizer__workspace').toggleClass('asl-wide-preview', /^(template-6|template-list)$/.test(template));
      // template-list / template-list-2 are list-only layouts with no map or InfoBox.
      var hasInfobox = template !== 'template-list' && template !== 'template-list-2';
      // asl-mobile-elements-open: under 1300px, Add Elements only shows when
      // opened (see the max-width:1299px rules in ui-customizer.css), so
      // Template Structure's own heading carries the one way back into it.
      $pane = $('<section id="asl-pane-customizer" class="asl-customizer-pane" role="tabpanel" aria-labelledby="asl-tab-customizer" hidden><label class="asl-structure-section">Layout<select data-structure-section><option value="list">Store List</option>' + (hasInfobox ? '<option value="infobox">InfoBox</option>' : '') + '</select></label><h3>Template Structure<span class="asl-info-icon" tabindex="0" title="Drag elements from the left, or use the grip handle to reorder them here.">' + ico('info') + '</span><button type="button" class="asl-mobile-elements-open" aria-label="Add Elements" title="Add Elements">' + ico('plus') + '</button></h3><p>Drag to reorder, or use the arrow buttons.</p><ol data-structure-rows></ol><div class="asl-builder-drop">Drop here to add</div><p data-structure-state role="status">Loading layout…</p></section>').appendTo($fields);
      $('.asl-builder-layout-control').remove();
      if (!$('.asl-builder-preview-heading').length) $('.asl-preview-toolbar').prepend('<strong class="asl-builder-preview-heading" hidden><span class="asl-builder-preview-heading-text">Preview: List</span><span class="asl-info-icon" tabindex="0" title="This shows how the List or InfoBox will look with your current layout.">' + ico('info') + '</span></strong>');
      $pane.find('.asl-structure-section').addClass('asl-builder-layout-control').prop('hidden', !active).insertAfter('.asl-builder-preview-heading');
      if (!$('.asl-builder-guide').length) $('.asl-customizer__workspace').append('<div class="asl-builder-guide" hidden><strong>&#9432; How it works:</strong><span>&#9312; Drag or click an element to add it.</span><span>&#9313; Reorder the template structure.</span><span>&#9314; Select an element to edit its settings.</span></div>');
      bind();
      (hasInfobox ? ['list', 'infobox'] : ['list']).forEach(function (part) {
        $.when(request('load_custom_template', {template: template, section: part}), request('reset_custom_template', {template: template, section: part})).done(function (loaded, baseline) {
          var response = loaded[0], original = baseline[0];
          if (token !== generation) return;
          if (!response.success || !original.success) {message(response.error || 'Unable to load layout.', 'error'); return;}
          var markup = response.html, match = markup.match(/<!--ASL-UI-STRUCTURE-0:([A-Za-z0-9+/=]+)-->/), saved;
          try {saved = match && JSON.parse(decodeURIComponent(escape(atob(match[1]))));} catch (_) {saved = null;}
          if (saved && (saved.version !== 1 || saved.section !== part || !Array.isArray(saved.fields) || saved.fields.length > 30 || saved.fields.some(function (item) {return !item || !definitions[item.type];}))) saved = null;
          var fields = saved ? saved.fields.map(normalize) : [];
          // Layouts saved before native stars became the Rating field: the
          // stars are still in the saved markup, so keep them as Rating.
          if (saved && !fields.some(function (item) {return item.type === 'rating';}) && hasNativeStars(markup.replace(/<!--ASL-UI-STRUCTURE-0:[\s\S]*?-->/, ''), part)) {
            var titleAt = fields.findIndex(function (item) {return item.type === 'title';});
            fields.splice(titleAt + 1, 0, normalize(field('rating')));
          }
          models[part] = {section: part, nativeSource: window.ASLNativeTemplate.augmentSource(saved ? (saved.source || original.html) : markup, part, template), original: markup, dirty: false, generated: !!saved, pending: !saved, fields: fields, initialFields: fields.map(function (item) {return $.extend({}, item);})};
          render(); inspect(); applyPreview();
        }).fail(function () {if (token === generation) message('Unable to load layout. Reload the template to retry.', 'error');});
      });
    }
  };
  $(window).on('beforeunload.aslStructure', function (event) {if (changed()) {event.preventDefault(); event.originalEvent.returnValue = '';}});
  $('#asl-live-preview').on('load.aslStructure', function () {previewDoc = null; clearTimeout(timer); timer = setTimeout(applyPreview, 800);});
  // Static, never re-created by a template switch, so these bind once here
  // rather than in bind(). Only do anything under 1300px (see setMobilePanel).
  $(document).on('click.aslStructure', '.asl-mobile-back', function () {setMobilePanel('structure');});
  $(document).on('click.aslStructure', '.asl-mobile-elements-open', function () {setElementsCollapsed(false); setMobilePanel('elements');});
  // Clicking the live-preview background (not the preview content itself,
  // which lives inside an iframe and never bubbles here) backs out of
  // whichever of Add Elements/Inspector is currently showing.
  $(document).on('click.aslStructure', '.is-structure-open .asl-preview-panel', function () {if (mobilePanel !== 'structure') setMobilePanel('structure');});
})(jQuery);
