(function() {
    'use strict';

    const LANGUAGES = ['Spanish', 'Italian', 'French', 'English', 'Russian', 'Latin'];

    // Embedded linguistic database (works without HTTP server)
    const EMBEDDED_DATA = {"metadata":{"description":"Comprehensive linguistic database with false friends, cognates, borrowed words, shared Latin roots, and cross-language relationships","languages":["Spanish","Italian","French","English","Russian","Latin","German","Greek"],"entryCount":85},"entries":[{"language":"Spanish","word":"burro","meaning":"donkey","root":{"language":"Latin","word":"burra"},"relations":[{"language":"Italian","word":"burro","meaning":"butter","type":"false_friend"},{"language":"French","word":"bourri","meaning":"old donkey (dialect)","type":"cognate"},{"language":"Portuguese","word":"burro","meaning":"donkey","type":"cognate"}]},{"language":"Spanish","word":"actual","meaning":"current, present","root":{"language":"Latin","word":"actualis"},"relations":[{"language":"English","word":"actual","meaning":"real, factual","type":"false_friend"},{"language":"French","word":"actuel","meaning":"current, present","type":"cognate"},{"language":"Italian","word":"attuale","meaning":"current, present","type":"cognate"}]},{"language":"Spanish","word":"librería","meaning":"bookstore","root":{"language":"Latin","word":"librum"},"relations":[{"language":"English","word":"library","meaning":"library","type":"false_friend"},{"language":"Italian","word":"libreria","meaning":"bookstore","type":"cognate"},{"language":"French","word":"librairie","meaning":"bookstore","type":"cognate"}]},{"language":"English","word":"library","meaning":"institution for borrowing books","root":{"language":"Latin","word":"librarium"},"relations":[{"language":"Spanish","word":"librería","meaning":"bookstore","type":"false_friend"},{"language":"French","word":"bibliothèque","meaning":"library","type":"semantic_relative"},{"language":"Russian","word":"библиотека","meaning":"library","type":"borrowed"}]},{"language":"English","word":"magazine","meaning":"periodical publication","root":{"language":"Arabic","word":"makhazin"},"relations":[{"language":"French","word":"magazine","meaning":"magazine","type":"borrowed"},{"language":"Russian","word":"магазин","meaning":"shop, store","type":"borrowed"}]},{"language":"Russian","word":"шоссе","meaning":"highway, paved road","root":{"language":"French","word":"chaussée"},"relations":[{"language":"French","word":"chaussée","meaning":"paved road","type":"borrowed_from"},{"language":"English","word":"chaise","meaning":"carriage","type":"semantic_relative"}]},{"language":"Russian","word":"этаж","meaning":"floor (of a building)","root":{"language":"French","word":"étage"},"relations":[{"language":"French","word":"étage","meaning":"floor, level","type":"borrowed_from"},{"language":"English","word":"stage","meaning":"stage","type":"cognate"}]},{"language":"French","word":"garage","meaning":"place for storing vehicles","root":{"language":"French","word":"garer"},"relations":[{"language":"English","word":"garage","meaning":"vehicle storage","type":"borrowed"},{"language":"Russian","word":"гараж","meaning":"garage","type":"borrowed"},{"language":"Spanish","word":"garaje","meaning":"garage","type":"borrowed"}]},{"language":"English","word":"piano","meaning":"musical instrument","root":{"language":"Italian","word":"pianoforte"},"relations":[{"language":"Italian","word":"piano","meaning":"soft, quiet","type":"false_friend"},{"language":"French","word":"piano","meaning":"piano","type":"borrowed"},{"language":"Russian","word":"пианино","meaning":"piano","type":"borrowed"}]},{"language":"Latin","word":"opera","meaning":"work, effort","root":{"language":"Latin","word":"opus"},"relations":[{"language":"Italian","word":"opera","meaning":"musical composition","type":"borrowed"},{"language":"English","word":"opera","meaning":"musical drama","type":"borrowed"},{"language":"English","word":"operation","meaning":"work, procedure","type":"cognate"}]},{"language":"Russian","word":"картофель","meaning":"potato","root":{"language":"German","word":"Kartoffel"},"relations":[{"language":"German","word":"Kartoffel","meaning":"potato","type":"borrowed_from"},{"language":"English","word":"potato","meaning":"potato","type":"semantic_relative"}]},{"language":"English","word":"butter","meaning":"dairy product","root":{"language":"Latin","word":"butyrum"},"relations":[{"language":"Latin","word":"butyrum","meaning":"butter","type":"borrowed_from"},{"language":"German","word":"Butter","meaning":"butter","type":"borrowed"},{"language":"Russian","word":"масло","meaning":"butter, oil","type":"semantic_relative"}]},{"language":"Latin","word":"butyrum","meaning":"butter (milk fat)","root":{"language":"Greek","word":"boutyron"},"relations":[{"language":"English","word":"butter","meaning":"butter","type":"borrowed"},{"language":"German","word":"Butter","meaning":"butter","type":"borrowed"}]},{"language":"Latin","word":"calceus","meaning":"shoe, boot","root":{"language":"Latin","word":"calx"},"relations":[{"language":"French","word":"chaussure","meaning":"shoe","type":"borrowed"},{"language":"Italian","word":"calzatura","meaning":"shoe","type":"cognate"},{"language":"Spanish","word":"calzado","meaning":"footwear","type":"cognate"}]},{"language":"Russian","word":"библиотека","meaning":"library","root":{"language":"Greek","word":"bibliotheke"},"relations":[{"language":"Greek","word":"βιβλιοθήκη","meaning":"library","type":"borrowed_from"},{"language":"English","word":"bibliotheca","meaning":"library (institution)","type":"borrowed"},{"language":"French","word":"bibliothèque","meaning":"library","type":"borrowed"}]},{"language":"Russian","word":"компьютер","meaning":"computer","root":{"language":"English","word":"computer"},"relations":[{"language":"English","word":"computer","meaning":"computer","type":"borrowed_from"},{"language":"French","word":"ordinateur","meaning":"computer","type":"semantic_relative"},{"language":"German","word":"Computer","meaning":"computer","type":"borrowed"}]},{"language":"Russian","word":"фойе","meaning":"lobby, entrance hall","root":{"language":"French","word":"foyer"},"relations":[{"language":"French","word":"foyer","meaning":"hearth, home, lobby","type":"borrowed_from"},{"language":"English","word":"foyer","meaning":"lobby","type":"borrowed"}]},{"language":"Italian","word":"burro","meaning":"butter","root":{"language":"Latin","word":"butyrum"},"relations":[{"language":"Spanish","word":"burro","meaning":"donkey","type":"false_friend"},{"language":"English","word":"butter","meaning":"butter","type":"cognate"}]},{"language":"French","word":"actuel","meaning":"current, present","root":{"language":"Latin","word":"actualis"},"relations":[{"language":"Spanish","word":"actual","meaning":"current, present","type":"cognate"},{"language":"English","word":"actual","meaning":"real, factual","type":"false_friend"},{"language":"Italian","word":"attuale","meaning":"current, present","type":"cognate"}]},{"language":"Spanish","word":"éxito","meaning":"success","root":{"language":"Latin","word":"exitus"},"relations":[{"language":"English","word":"exit","meaning":"way out, departure","type":"false_friend"},{"language":"French","word":"exit","meaning":"exit (theater)","type":"cognate"},{"language":"Italian","word":"uscita","meaning":"exit, way out","type":"cognate"}]},{"language":"English","word":"exit","meaning":"way out, departure","root":{"language":"Latin","word":"exire"},"relations":[{"language":"Spanish","word":"éxito","meaning":"success","type":"false_friend"},{"language":"French","word":"sortie","meaning":"way out, exit","type":"semantic_relative"},{"language":"Russian","word":"выход","meaning":"exit, way out","type":"semantic_relative"}]},{"language":"Spanish","word":"molestia","meaning":"annoyance, bother","root":{"language":"Latin","word":"molestia"},"relations":[{"language":"English","word":"molest","meaning":"to abuse, assault","type":"false_friend"},{"language":"French","word":"molester","meaning":"to bother","type":"cognate"},{"language":"Italian","word":"molestia","meaning":"annoyance","type":"cognate"}]},{"language":"English","word":"molest","meaning":"to sexually abuse","root":{"language":"Latin","word":"molestare"},"relations":[{"language":"Spanish","word":"molestar","meaning":"to bother, annoy","type":"false_friend"},{"language":"French","word":"molester","meaning":"to assault","type":"cognate"}]},{"language":"French","word":"déranger","meaning":"to disturb, bother","root":{"language":"Latin","word":"derangere"},"relations":[{"language":"English","word":"derange","meaning":"to displace mentally","type":"false_friend"},{"language":"German","word":"derangieren","meaning":"to disrupt","type":"borrowed"}]},{"language":"English","word":"eventually","meaning":"finally, in the end","root":{"language":"Latin","word":"eventualis"},"relations":[{"language":"Spanish","word":"eventual","meaning":"contingent, possible","type":"false_friend"},{"language":"French","word":"éventuel","meaning":"possible","type":"false_friend"}]},{"language":"Spanish","word":"sala","meaning":"room, living room","root":{"language":"Germanic","word":"sal"},"relations":[{"language":"English","word":"salon","meaning":"drawing room","type":"cognate"},{"language":"French","word":"salon","meaning":"drawing room, lounge","type":"cognate"}]},{"language":"Spanish","word":"campa","meaning":"flat area near church","root":{"language":"Latin","word":"campus"},"relations":[{"language":"English","word":"campo","meaning":"countryside (Spanish)","type":"false_friend"},{"language":"Italian","word":"campo","meaning":"field","type":"cognate"}]},{"language":"Latin","word":"campus","meaning":"field, open area","root":{"language":"Latin","word":"campus"},"relations":[{"language":"English","word":"campus","meaning":"university grounds","type":"borrowed"},{"language":"Spanish","word":"campo","meaning":"countryside, field","type":"cognate"},{"language":"Italian","word":"campo","meaning":"field","type":"cognate"},{"language":"French","word":"champ","meaning":"field","type":"cognate"}]},{"language":"Spanish","word":"pronto","meaning":"quickly, soon","root":{"language":"Latin","word":"promptus"},"relations":[{"language":"English","word":"pronto","meaning":"immediately (slang)","type":"borrowed"},{"language":"Italian","word":"pronto","meaning":"ready","type":"cognate"}]},{"language":"English","word":"sensible","meaning":"having good judgment","root":{"language":"Latin","word":"sensis"},"relations":[{"language":"Spanish","word":"sensible","meaning":"sensitive","type":"false_friend"},{"language":"French","word":"sensible","meaning":"sensitive","type":"false_friend"}]},{"language":"French","word":"ordonnance","meaning":"prescription, order","root":{"language":"Latin","word":"ordinare"},"relations":[{"language":"English","word":"ordinance","meaning":"law, regulation","type":"false_friend"},{"language":"Spanish","word":"orden","meaning":"order","type":"cognate"}]},{"language":"Russian","word":"метро","meaning":"subway, metro","root":{"language":"French","word":"metropolitain"},"relations":[{"language":"French","word":"métro","meaning":"subway","type":"borrowed_from"},{"language":"English","word":"metro","meaning":"subway system","type":"borrowed"}]},{"language":"Russian","word":"троллейбус","meaning":"trolleybus","root":{"language":"English","word":"trolleybus"},"relations":[{"language":"English","word":"trolleybus","meaning":"trolleybus","type":"borrowed_from"},{"language":"French","word":"trolleybus","meaning":"trolleybus","type":"borrowed"}]},{"language":"English","word":"balloon","meaning":"inflated object","root":{"language":"Italian","word":"ballone"},"relations":[{"language":"Italian","word":"pallone","meaning":"large ball","type":"cognate"},{"language":"French","word":"ballon","meaning":"balloon","type":"borrowed"}]},{"language":"Russian","word":"макароны","meaning":"pasta, macaroni","root":{"language":"Italian","word":"maccheroni"},"relations":[{"language":"Italian","word":"maccheroni","meaning":"pasta","type":"borrowed_from"},{"language":"English","word":"macaroni","meaning":"pasta","type":"borrowed"}]},{"language":"Russian","word":"пальто","meaning":"overcoat","root":{"language":"French","word":"paletot"},"relations":[{"language":"French","word":"paletot","meaning":"overcoat","type":"borrowed_from"},{"language":"English","word":"paletot","meaning":"coat (archaic)","type":"borrowed"}]},{"language":"Russian","word":"такси","meaning":"taxi, cab","root":{"language":"English","word":"taxi"},"relations":[{"language":"English","word":"taxi","meaning":"taxi","type":"borrowed_from"},{"language":"French","word":"taxi","meaning":"taxi","type":"borrowed"},{"language":"German","word":"Taxi","meaning":"taxi","type":"borrowed"}]},{"language":"Russian","word":"суп","meaning":"soup","root":{"language":"French","word":"soupe"},"relations":[{"language":"French","word":"soupe","meaning":"soup","type":"borrowed_from"},{"language":"English","word":"soup","meaning":"soup","type":"borrowed"},{"language":"German","word":"Suppe","meaning":"soup","type":"borrowed"}]},{"language":"Russian","word":"кекс","meaning":"cake","root":{"language":"English","word":"cake"},"relations":[{"language":"English","word":"cake","meaning":"cake","type":"borrowed_from"},{"language":"German","word":"Keks","meaning":"biscuit","type":"borrowed"}]},{"language":"Russian","word":"бизнес","meaning":"business","root":{"language":"English","word":"business"},"relations":[{"language":"English","word":"business","meaning":"business","type":"borrowed_from"},{"language":"French","word":"business","meaning":"business (informal)","type":"borrowed"}]},{"language":"Russian","word":"офис","meaning":"office","root":{"language":"English","word":"office"},"relations":[{"language":"English","word":"office","meaning":"office","type":"borrowed_from"},{"language":"French","word":"bureau","meaning":"office","type":"semantic_relative"}]},{"language":"Russian","word":"спорт","meaning":"sport","root":{"language":"English","word":"sport"},"relations":[{"language":"English","word":"sport","meaning":"sport","type":"borrowed_from"},{"language":"German","word":"Sport","meaning":"sport","type":"borrowed"},{"language":"French","word":"sport","meaning":"sport","type":"borrowed"}]},{"language":"Russian","word":"футбол","meaning":"football (soccer)","root":{"language":"English","word":"football"},"relations":[{"language":"English","word":"football","meaning":"football (American/Canadian)","type":"false_friend"},{"language":"German","word":"Fusball","meaning":"soccer","type":"borrowed"}]},{"language":"Italian","word":"cattivo","meaning":"bad, wicked","root":{"language":"Latin","word":"captivus"},"relations":[{"language":"English","word":"captive","meaning":"prisoner","type":"false_friend"},{"language":"French","word":"mauvais","meaning":"bad","type":"semantic_relative"}]},{"language":"Latin","word":"captivus","meaning":"captive, prisoner","root":{"language":"Latin","word":"capere"},"relations":[{"language":"Italian","word":"cattivo","meaning":"bad, wicked","type":"false_friend"},{"language":"English","word":"captive","meaning":"prisoner","type":"borrowed"}]},{"language":"Spanish","word":"aprovechar","meaning":"to take advantage of","root":{"language":"Latin","word":"approbare"},"relations":[{"language":"English","word":"approve","meaning":"to authorize","type":"false_friend"},{"language":"Italian","word":"approfittare","meaning":"to take advantage","type":"cognate"}]},{"language":"Spanish","word":"intoxicar","meaning":"to poison","root":{"language":"Latin","word":"intoxicare"},"relations":[{"language":"English","word":"intoxicate","meaning":"to excite, poison","type":"cognate"},{"language":"French","word":"intoxiquer","meaning":"to poison","type":"cognate"}]},{"language":"French","word":"blesser","meaning":"to hurt, wound","root":{"language":"Germanic","word":"blasen"},"relations":[{"language":"English","word":"bless","meaning":"to sanctify","type":"false_friend"},{"language":"German","word":"verletzen","meaning":"to injure","type":"semantic_relative"}]},{"language":"Latin","word":"fructus","meaning":"fruit, enjoyment","root":{"language":"Latin","word":"frui"},"relations":[{"language":"English","word":"fruit","meaning":"fruit","type":"borrowed"},{"language":"French","word":"fruit","meaning":"fruit","type":"borrowed"},{"language":"Spanish","word":"fruto","meaning":"fruit","type":"cognate"},{"language":"Italian","word":"frutto","meaning":"fruit","type":"cognate"}]},{"language":"Latin","word":"mensa","meaning":"table","root":{"language":"Latin","word":"mensa"},"relations":[{"language":"English","word":"table","meaning":"table","type":"borrowed"},{"language":"French","word":"table","meaning":"table","type":"borrowed"},{"language":"Spanish","word":"mesa","meaning":"table","type":"cognate"},{"language":"Italian","word":"tavola","meaning":"table","type":"semantic_relative"}]},{"language":"Latin","word":"natura","meaning":"nature","root":{"language":"Latin","word":"nasci"},"relations":[{"language":"English","word":"nature","meaning":"nature","type":"borrowed"},{"language":"French","word":"nature","meaning":"nature","type":"borrowed"},{"language":"Spanish","word":"naturaleza","meaning":"nature","type":"cognate"},{"language":"Italian","word":"natura","meaning":"nature","type":"cognate"}]},{"language":"Latin","word":"pax","meaning":"peace","root":{"language":"Latin","word":"pax"},"relations":[{"language":"English","word":"peace","meaning":"peace","type":"borrowed"},{"language":"Spanish","word":"paz","meaning":"peace","type":"cognate"},{"language":"Italian","word":"pace","meaning":"peace","type":"cognate"},{"language":"French","word":"paix","meaning":"peace","type":"cognate"}]},{"language":"Latin","word":"rex","meaning":"king","root":{"language":"Latin","word":"regere"},"relations":[{"language":"English","word":"king","meaning":"king","type":"semantic_relative"},{"language":"Spanish","word":"rey","meaning":"king","type":"cognate"},{"language":"Italian","word":"re","meaning":"king","type":"cognate"},{"language":"French","word":"roi","meaning":"king","type":"cognate"}]},{"language":"Latin","word":"magister","meaning":"teacher, master","root":{"language":"Latin","word":"magister"},"relations":[{"language":"English","word":"master","meaning":"master","type":"cognate"},{"language":"French","word":"maitre","meaning":"master","type":"cognate"},{"language":"Spanish","word":"maestro","meaning":"teacher","type":"cognate"},{"language":"Italian","word":"maestro","meaning":"teacher","type":"cognate"}]},{"language":"Latin","word":"schola","meaning":"school, leisure","root":{"language":"Greek","word":"schole"},"relations":[{"language":"English","word":"school","meaning":"school","type":"borrowed"},{"language":"French","word":"école","meaning":"school","type":"borrowed"},{"language":"German","word":"Schule","meaning":"school","type":"borrowed"}]},{"language":"Latin","word":"bibliotheca","meaning":"library","root":{"language":"Greek","word":"bibliotheke"},"relations":[{"language":"English","word":"bibliotheca","meaning":"library collection","type":"borrowed"},{"language":"Italian","word":"biblioteca","meaning":"library","type":"borrowed"},{"language":"French","word":"bibliothèque","meaning":"library","type":"borrowed"}]},{"language":"Latin","word":"theatrum","meaning":"theater","root":{"language":"Greek","word":"theatron"},"relations":[{"language":"English","word":"theater","meaning":"theater","type":"borrowed"},{"language":"French","word":"theatre","meaning":"theater","type":"borrowed"},{"language":"Spanish","word":"teatro","meaning":"theater","type":"borrowed"}]},{"language":"Latin","word":"philosophia","meaning":"love of wisdom","root":{"language":"Greek","word":"philosophia"},"relations":[{"language":"English","word":"philosophy","meaning":"philosophy","type":"borrowed"},{"language":"French","word":"philosophie","meaning":"philosophy","type":"borrowed"},{"language":"Spanish","word":"filosofia","meaning":"philosophy","type":"borrowed"}]},{"language":"Latin","word":"tempus","meaning":"time","root":{"language":"Latin","word":"tempus"},"relations":[{"language":"English","word":"time","meaning":"time","type":"semantic_relative"},{"language":"French","word":"temps","meaning":"time, weather","type":"cognate"},{"language":"Spanish","word":"tiempo","meaning":"time, weather","type":"cognate"},{"language":"Italian","word":"tempo","meaning":"time, weather","type":"cognate"}]},{"language":"Latin","word":"luna","meaning":"moon","root":{"language":"Latin","word":"luna"},"relations":[{"language":"English","word":"moon","meaning":"moon","type":"semantic_relative"},{"language":"French","word":"lune","meaning":"moon","type":"cognate"},{"language":"Spanish","word":"luna","meaning":"moon","type":"cognate"},{"language":"Italian","word":"luna","meaning":"moon","type":"cognate"}]},{"language":"Latin","word":"sol","meaning":"sun","root":{"language":"Latin","word":"sol"},"relations":[{"language":"English","word":"sun","meaning":"sun","type":"semantic_relative"},{"language":"French","word":"soleil","meaning":"sun","type":"cognate"},{"language":"Spanish","word":"sol","meaning":"sun","type":"cognate"},{"language":"Italian","word":"sole","meaning":"sun","type":"cognate"}]},{"language":"Latin","word":"terra","meaning":"earth, land","root":{"language":"Latin","word":"terra"},"relations":[{"language":"English","word":"earth","meaning":"earth","type":"semantic_relative"},{"language":"French","word":"terre","meaning":"earth, land","type":"cognate"},{"language":"Spanish","word":"tierra","meaning":"earth, land","type":"cognate"},{"language":"Italian","word":"terra","meaning":"earth, land","type":"cognate"}]},{"language":"Latin","word":"aqua","meaning":"water","root":{"language":"Latin","word":"aqua"},"relations":[{"language":"English","word":"water","meaning":"water","type":"semantic_relative"},{"language":"French","word":"eau","meaning":"water","type":"cognate"},{"language":"Spanish","word":"agua","meaning":"water","type":"cognate"},{"language":"Italian","word":"acqua","meaning":"water","type":"cognate"}]},{"language":"Latin","word":"ignis","meaning":"fire","root":{"language":"Latin","word":"ignis"},"relations":[{"language":"English","word":"fire","meaning":"fire","type":"semantic_relative"},{"language":"French","word":"feu","meaning":"fire","type":"cognate"},{"language":"Spanish","word":"fuego","meaning":"fire","type":"cognate"},{"language":"Italian","word":"fuoco","meaning":"fire","type":"cognate"}]},{"language":"Latin","word":"frater","meaning":"brother","root":{"language":"Latin","word":"frater"},"relations":[{"language":"English","word":"brother","meaning":"brother","type":"semantic_relative"},{"language":"French","word":"frere","meaning":"brother","type":"cognate"},{"language":"Spanish","word":"hermano","meaning":"brother","type":"cognate"},{"language":"Italian","word":"fratello","meaning":"brother","type":"cognate"}]},{"language":"Latin","word":"pater","meaning":"father","root":{"language":"Latin","word":"pater"},"relations":[{"language":"English","word":"father","meaning":"father","type":"semantic_relative"},{"language":"French","word":"pere","meaning":"father","type":"cognate"},{"language":"Spanish","word":"padre","meaning":"father","type":"cognate"},{"language":"Italian","word":"padre","meaning":"father","type":"cognate"}]},{"language":"Latin","word":"mater","meaning":"mother","root":{"language":"Latin","word":"mater"},"relations":[{"language":"English","word":"mother","meaning":"mother","type":"semantic_relative"},{"language":"French","word":"mere","meaning":"mother","type":"cognate"},{"language":"Spanish","word":"madre","meaning":"mother","type":"cognate"},{"language":"Italian","word":"madre","meaning":"mother","type":"cognate"}]},{"language":"Latin","word":"frons","meaning":"forehead, front","root":{"language":"Latin","word":"frons"},"relations":[{"language":"English","word":"front","meaning":"front","type":"cognate"},{"language":"French","word":"front","meaning":"front","type":"cognate"},{"language":"Spanish","word":"frente","meaning":"forehead, front","type":"cognate"}]},{"language":"Spanish","word":"asistir","meaning":"to attend (an event), assist","root":{"language":"Latin","word":"assistere"},"relations":[{"language":"English","word":"assist","meaning":"to help","type":"false_friend"},{"language":"French","word":"assister","meaning":"to attend, assist","type":"cognate"}]},{"language":"Russian","word":"ресторан","meaning":"restaurant","root":{"language":"French","word":"restaurant"},"relations":[{"language":"French","word":"restaurant","meaning":"restaurant","type":"borrowed_from"},{"language":"English","word":"restaurant","meaning":"restaurant","type":"borrowed"}]},{"language":"Russian","word":"бульдозер","meaning":"bulldozer","root":{"language":"English","word":"bulldozer"},"relations":[{"language":"English","word":"bulldozer","meaning":"bulldozer","type":"borrowed_from"},{"language":"French","word":"bulldozer","meaning":"bulldozer","type":"borrowed"}]},{"language":"Russian","word":"планета","meaning":"planet","root":{"language":"Greek","word":"planetes"},"relations":[{"language":"Greek","word":"πλανήτης","meaning":"wanderer","type":"borrowed_from"},{"language":"English","word":"planet","meaning":"planet","type":"borrowed"},{"language":"French","word":"planete","meaning":"planet","type":"borrowed"}]},{"language":"Russian","word":"антресоль","meaning":"loft, mezzanine","root":{"language":"French","word":"entresol"},"relations":[{"language":"French","word":"entresol","meaning":"mezzanine","type":"borrowed_from"},{"language":"English","word":"entresol","meaning":"mezzanine","type":"borrowed"}]},{"language":"English","word":"studio","meaning":"workroom","root":{"language":"Italian","word":"studio"},"relations":[{"language":"Italian","word":"studio","meaning":"study, room","type":"borrowed_from"},{"language":"Russian","word":"студия","meaning":"studio, workroom","type":"borrowed"},{"language":"French","word":"studio","meaning":"studio","type":"borrowed"}]},{"language":"Latin","word":"vestibulum","meaning":"entrance hall","root":{"language":"Latin","word":"vestibulum"},"relations":[{"language":"English","word":"vestibule","meaning":"entrance hall","type":"borrowed"},{"language":"French","word":"vestibule","meaning":"entrance hall","type":"borrowed"},{"language":"Russian","word":"вестибюль","meaning":"entrance hall","type":"borrowed"}]},{"language":"Latin","word":"miraculum","meaning":"wonder, marvel","root":{"language":"Latin","word":"mirari"},"relations":[{"language":"English","word":"miracle","meaning":"miracle","type":"borrowed"},{"language":"French","word":"miracle","meaning":"miracle","type":"borrowed"},{"language":"Spanish","word":"milagro","meaning":"miracle","type":"cognate"},{"language":"Italian","word":"miracolo","meaning":"miracle","type":"cognate"}]},{"language":"Spanish","word":"costumbre","meaning":"custom, habit","root":{"language":"Latin","word":"consuetudo"},"relations":[{"language":"English","word":"custom","meaning":"tradition, habit","type":"false_friend"},{"language":"French","word":"coutume","meaning":"custom, habit","type":"cognate"},{"language":"Italian","word":"costume","meaning":"custom, habit","type":"cognate"}]}]};

    let linguisticData = null;
    let currentEntry = null;
    let autocompleteTimeout = null;
    let graphNodes = [];
    let graphEdges = [];
    let graphCanvas = null;
    let graphCtx = null;
    let selectedNode = null;
    let hoveredNode = null;
    let animationFrame = null;
    let nodePositions = {};

    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => document.querySelectorAll(selector);

    function init() {
        loadDatabase();
        bindEvents();
        initGraph();
    }

    function loadDatabase() {
        // Use embedded data directly (works with file:// protocol)
        linguisticData = EMBEDDED_DATA;
        announce('Database loaded with ' + linguisticData.entries.length + ' entries');
    }

    function bindEvents() {
        const searchInput = $('#word-search');
        const searchBtn = $('#search-btn');
        const randomBtn = $('#random-btn');
        const autocompleteDropdown = $('#autocomplete-dropdown');

        searchInput.addEventListener('input', handleAutocomplete);
        searchInput.addEventListener('keydown', handleSearchKeydown);
        searchInput.addEventListener('focus', showAutocomplete);
        searchInput.addEventListener('blur', hideAutocompleteDelayed);
        searchBtn.addEventListener('click', performSearch);
        randomBtn.addEventListener('click', exploreRandomWord);

        $$('[name="language"]').forEach(checkbox => {
            checkbox.addEventListener('change', filterResults);
        });

        const graphLayout = $('#graph-layout');
        if (graphLayout) {
            graphLayout.addEventListener('change', updateGraphLayout);
        }

        if (graphCanvas) {
            graphCanvas.addEventListener('mousedown', handleGraphMouseDown);
            graphCanvas.addEventListener('mousemove', handleGraphMouseMove);
            graphCanvas.addEventListener('mouseup', handleGraphMouseUp);
            graphCanvas.addEventListener('mouseleave', handleGraphMouseLeave);
            graphCanvas.addEventListener('click', handleGraphClick);
        }
    }

    function handleAutocomplete(event) {
        clearTimeout(autocompleteTimeout);
        const query = event.target.value.toLowerCase().trim();

        if (query.length < 2) {
            hideAutocomplete();
            return;
        }

        autocompleteTimeout = setTimeout(() => {
            showSuggestions(query);
        }, 150);
    }

    function showSuggestions(query) {
        const dropdown = $('#autocomplete-dropdown');
        if (!linguisticData || !dropdown) return;

        const matches = getMatchingWords(query);
        const limitedMatches = matches.slice(0, 8);

        if (limitedMatches.length === 0) {
            hideAutocomplete();
            return;
        }

        dropdown.innerHTML = limitedMatches
            .map(match => `<li role="option" data-word="${escapeHtml(match.word)}" data-language="${escapeHtml(match.language)}">${escapeHtml(match.word)} <span class="suggestion-lang">(${escapeHtml(match.language)})</span></li>`)
            .join('');

        dropdown.querySelectorAll('li').forEach(li => {
            li.addEventListener('mousedown', selectSuggestion);
        });

        dropdown.setAttribute('aria-hidden', 'false');
        dropdown.style.display = 'block';
    }

    function selectSuggestion(event) {
        const word = event.target.dataset.word;
        const language = event.target.dataset.language;
        const searchInput = $('#word-search');

        if (word) {
            searchInput.value = word;
            hideAutocomplete();
            performSearch();
        }
    }

    function hideAutocomplete() {
        const dropdown = $('#autocomplete-dropdown');
        if (dropdown) {
            dropdown.innerHTML = '';
            dropdown.setAttribute('aria-hidden', 'true');
            dropdown.style.display = 'none';
        }
    }

    function hideAutocompleteDelayed() {
        setTimeout(hideAutocomplete, 150);
    }

    function showAutocomplete() {
        const query = $('#word-search').value.trim();
        if (query.length >= 2) {
            showSuggestions(query);
        }
    }

    function getMatchingWords(query) {
        if (!linguisticData) return [];

        const words = new Map();

        linguisticData.entries.forEach(entry => {
            if (entry.word.toLowerCase().includes(query)) {
                const key = `${entry.word.toLowerCase()}-${entry.language}`;
                if (!words.has(key)) {
                    words.set(key, { word: entry.word, language: entry.language, meaning: entry.meaning });
                }
            }

            if (entry.relations) {
                entry.relations.forEach(rel => {
                    if (rel.word.toLowerCase().includes(query)) {
                        const key = `${rel.word.toLowerCase()}-${rel.language}`;
                        if (!words.has(key)) {
                            words.set(key, { word: rel.word, language: rel.language, meaning: rel.meaning });
                        }
                    }
                });
            }
        });

        return Array.from(words.values())
            .sort((a, b) => a.word.toLowerCase().localeCompare(b.word.toLowerCase()));
    }

    function handleSearchKeydown(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            hideAutocomplete();
            performSearch();
        } else if (event.key === 'Escape') {
            hideAutocomplete();
        }
    }

    function performSearch() {
        const query = $('#word-search').value.trim().toLowerCase();

        if (!query) {
            announce('Please enter a word to search');
            return;
        }

        if (!linguisticData) {
            announce('Database not loaded yet');
            return;
        }

        const entry = findEntry(query);

        if (entry) {
            currentEntry = entry;
            displayWord(entry);
            announce('Found: ' + entry.word + ' (' + entry.language + ')');
        } else {
            showNotFound();
            announce('Word not found in dataset');
        }
    }

    function findEntry(query) {
        return linguisticData.entries.find(entry => {
            if (entry.word.toLowerCase() === query) return true;
            if (entry.word.toLowerCase().includes(query)) return true;

            return entry.relations.some(rel => rel.word.toLowerCase() === query || rel.word.toLowerCase().includes(query));
        });
    }

    function displayWord(entry) {
        displayPrimaryWord(entry);
        displayCognates(entry);
        displayFalseFriends(entry);
        displayEtymologyTree(entry);
        displayBorrowingFlow(entry);
        updateGraph(entry);
    }

    function displayPrimaryWord(entry) {
        $('#primary-word').textContent = entry.word;
        $('#primary-language').textContent = entry.language;
        $('#primary-meaning').textContent = entry.meaning;

        if (entry.root) {
            $('#root-origin').textContent = entry.root.language;
            $('#root-word').textContent = entry.root.word;
        } else {
            $('#root-origin').textContent = '-';
            $('#root-word').textContent = '-';
        }

        announce('Displaying details for ' + entry.word);
    }

    function displayCognates(entry) {
        const container = $('#cognate-cards');
        const activeLanguages = getActiveLanguages();
        const filteredRelations = entry.relations.filter(rel => activeLanguages.has(rel.language.toLowerCase()));
        const cognateRelations = filteredRelations.filter(rel => rel.type === 'cognate' || rel.type === 'borrowed' || rel.type === 'semantic_shift' || rel.type === 'semantic_relative');

        if (cognateRelations.length === 0) {
            container.innerHTML = '<p class="placeholder-text">No cognate relationships found for selected languages</p>';
            return;
        }

        container.innerHTML = cognateRelations.map(rel => createRelationCard(rel)).join('');
        animateCards(container);
    }

    function displayFalseFriends(entry) {
        const container = $('#false-friends-cards');
        const activeLanguages = getActiveLanguages();
        const filteredRelations = entry.relations.filter(rel => activeLanguages.has(rel.language.toLowerCase()));
        const falseFriends = filteredRelations.filter(rel => rel.type === 'false_friend');

        if (falseFriends.length === 0) {
            container.innerHTML = '<p class="placeholder-text">No false friends found for selected languages</p>';
            return;
        }

        container.innerHTML = falseFriends.map(rel => createRelationCard(rel, true)).join('');
        animateCards(container);
    }

    function createRelationCard(rel, isFalseFriend = false) {
        const typeClass = rel.type.replace(/_/g, '-');
        return `
            <div class="relation-card ${typeClass}" role="listitem" tabindex="0" data-language="${escapeHtml(rel.language)}" data-word="${escapeHtml(rel.word)}">
                <div class="card-header">
                    <span class="card-language">${escapeHtml(rel.language)}</span>
                    <span class="card-type relation-type-${typeClass}">${formatRelationType(rel.type)}</span>
                </div>
                <div class="card-word">${escapeHtml(rel.word)}</div>
                <div class="card-meaning">${escapeHtml(rel.meaning)}</div>
            </div>
        `;
    }

    function formatRelationType(type) {
        return type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }

    function getActiveLanguages() {
        const active = new Set();
        $$('[name="language"]:checked').forEach(cb => {
            active.add(cb.value);
        });
        return active;
    }

    function filterResults() {
        if (currentEntry) {
            displayCognates(currentEntry);
            displayFalseFriends(currentEntry);
        }
    }

    function displayEtymologyTree(entry) {
        const container = $('#etymology-tree');
        const path = buildEtymologyPath(entry);

        if (path.length === 0) {
            container.innerHTML = '<p class="placeholder-text">No etymology information available</p>';
            return;
        }

        container.innerHTML = buildTreeHTML(path);
        container.setAttribute('aria-label', 'Etymology tree for ' + entry.word);

        setTimeout(() => {
            animateTree(container);
        }, 50);
    }

    function buildEtymologyPath(entry) {
        const path = [{ word: entry.word, language: entry.language, meaning: entry.meaning }];

        if (entry.root) {
            path.push({ word: entry.root.word, language: entry.root.language, meaning: 'origin', isRoot: true });

            let parent = findEntryByWordAndLanguage(entry.root.word, entry.root.language);
            while (parent && parent.root) {
                path.push({ word: parent.root.word, language: parent.root.language, meaning: 'origin', isRoot: true });
                parent = findEntryByWordAndLanguage(parent.root.word, parent.root.language);
            }
        }

        return path;
    }

    function findEntryByWordAndLanguage(word, language) {
        if (!linguisticData) return null;
        return linguisticData.entries.find(e => e.word === word && e.language === language);
    }

    function buildTreeHTML(path) {
        if (path.length <= 1) {
            return `<div class="tree-root">${escapeHtml(path[0].word)} <span class="tree-lang">(${escapeHtml(path[0].language)})</span></div>`;
        }

        let html = '';
        const lastIndex = path.length - 1;

        for (let i = lastIndex; i >= 0; i--) {
            const node = path[i];
            const isFirst = i === lastIndex;
            const isLast = i === 0;

            if (i === lastIndex) {
                html += `<div class="tree-node tree-origin">${escapeHtml(node.word)} <span class="tree-lang">(${escapeHtml(node.language)})</span>`;
                if (i > 0) html += '<div class="tree-branch">';
            } else if (i === 0) {
                html += `<div class="tree-node tree-current">${escapeHtml(node.word)} <span class="tree-lang">(${escapeHtml(node.language)})</span></div>`;
                for (let j = 0; j < i; j++) {
                    html += '</div>';
                }
            } else {
                html += `<div class="tree-node tree-middle">${escapeHtml(node.word)} <span class="tree-lang">(${escapeHtml(node.language)})</span><div class="tree-branch">`;
            }
        }

        return html;
    }

    function animateTree(container) {
        const nodes = container.querySelectorAll('.tree-node');
        nodes.forEach((node, index) => {
            node.style.opacity = '0';
            node.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                node.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                node.style.opacity = '1';
                node.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    function displayBorrowingFlow(entry) {
        const container = $('#borrowing-flow');
        const borrows = entry.relations.filter(rel => rel.type.includes('borrowed'));

        if (borrows.length === 0) {
            container.innerHTML = '<p class="placeholder-text">No borrowing relationships found</p>';
            return;
        }

        const activeLanguages = getActiveLanguages();
        const filteredBorrows = borrows.filter(b => activeLanguages.has(b.language.toLowerCase()));

        if (filteredBorrows.length === 0) {
            container.innerHTML = '<p class="placeholder-text">No borrowing relationships found for selected languages</p>';
            return;
        }

        let html = '<div class="flow-chain">';
        html += `<div class="flow-node flow-source">${escapeHtml(entry.word)}<span class="flow-lang">(${escapeHtml(entry.language)})</span></div>`;

        filteredBorrows.forEach((borrow, index) => {
            html += '<div class="flow-arrow" aria-hidden="true">→</div>';
            html += `<div class="flow-node flow-target">${escapeHtml(borrow.word)}<span class="flow-lang">(${escapeHtml(borrow.language)})</span></div>`;
        });

        html += '</div>';
        container.innerHTML = html;

        setTimeout(() => {
            animateFlow(container);
        }, 50);
    }

    function animateFlow(container) {
        const arrows = container.querySelectorAll('.flow-arrow');
        arrows.forEach((arrow, index) => {
            arrow.style.opacity = '0';
            setTimeout(() => {
                arrow.style.transition = 'opacity 0.3s ease';
                arrow.style.opacity = '1';
            }, index * 150);
        });
    }

    function initGraph() {
        graphCanvas = $('#relationship-canvas');
        if (!graphCanvas) return;

        graphCtx = graphCanvas.getContext('2d');
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        startGraphAnimation();
    }

    function resizeCanvas() {
        if (!graphCanvas) return;
        const container = graphCanvas.parentElement;
        const rect = container.getBoundingClientRect();
        graphCanvas.width = rect.width || 800;
        graphCanvas.height = 500;
    }

    function updateGraph(entry) {
        if (!graphCtx) return;

        buildGraphData(entry);
        nodePositions = {};

        entry.relations.forEach((rel, i) => {
            const angle = (i / entry.relations.length) * Math.PI * 2;
            const radius = 150;
            nodePositions[i] = {
                x: graphCanvas.width / 2 + Math.cos(angle) * radius,
                y: graphCanvas.height / 2 + Math.sin(angle) * radius,
                vx: 0,
                vy: 0
            };
        });
    }

    function buildGraphData(entry) {
        graphNodes = [];
        graphEdges = [];

        graphNodes.push({
            id: 'primary',
            label: entry.word,
            language: entry.language,
            type: 'primary',
            x: graphCanvas.width / 2,
            y: graphCanvas.height / 2
        });

        entry.relations.forEach((rel, index) => {
            graphNodes.push({
                id: 'rel-' + index,
                label: rel.word,
                language: rel.language,
                type: rel.type === 'false_friend' ? 'false_friend' : 'cognate',
                x: 0,
                y: 0
            });

            graphEdges.push({
                source: 'primary',
                target: 'rel-' + index,
                type: rel.type
            });
        });
    }

    function startGraphAnimation() {
        function animate() {
            updateGraphPositions();
            renderGraph();
            animationFrame = requestAnimationFrame(animate);
        }
        animate();
    }

    function updateGraphPositions() {
        const layout = $('#graph-layout')?.value || 'force';

        if (layout === 'force') {
            updateForceLayout();
        } else if (layout === 'radial') {
            updateRadialLayout();
        } else if (layout === 'hierarchical') {
            updateHierarchicalLayout();
        }
    }

    function updateForceLayout() {
        const iterations = 300;

        for (let i = 0; i < iterations; i++) {
            const forces = {};

            graphNodes.forEach(node => {
                forces[node.id] = { fx: 0, fy: 0 };
            });

            graphEdges.forEach(edge => {
                const source = graphNodes.find(n => n.id === edge.source);
                const target = graphNodes.find(n => n.id === edge.target);
                if (!source || !target) return;

                const dx = target.x - source.x;
                const dy = target.y - source.y;
                const distance = Math.sqrt(dx * dx + dy * dy) || 1;
                const force = 100 - distance;

                forces[source.id].fx += (dx / distance) * force * 0.1;
                forces[source.id].fy += (dy / distance) * force * 0.1;
                forces[target.id].fx -= (dx / distance) * force * 0.1;
                forces[target.id].fy -= (dy / distance) * force * 0.1;
            });

            graphNodes.forEach((node, j) => {
                if (j === 0) return;
                if (!nodePositions[j]) {
                    nodePositions[j] = {
                        x: Math.random() * graphCanvas.width,
                        y: Math.random() * graphCanvas.height,
                        vx: 0,
                        vy: 0
                    };
                }

                nodePositions[j].vx = (nodePositions[j].vx || 0) * 0.9 + forces[node.id].fx * 0.1;
                nodePositions[j].vy = (nodePositions[j].vy || 0) * 0.9 + forces[node.id].fy * 0.1;
                node.x += nodePositions[j].vx;
                node.y += nodePositions[j].vy;

                node.x = Math.max(50, Math.min(graphCanvas.width - 50, node.x));
                node.y = Math.max(50, Math.min(graphCanvas.height - 50, node.y));
            });
        }
    }

    function updateRadialLayout() {
        graphNodes[0].x = graphCanvas.width / 2;
        graphNodes[0].y = graphCanvas.height / 2;

        const radius = Math.min(graphCanvas.width, graphCanvas.height) / 3;

        for (let i = 1; i < graphNodes.length; i++) {
            const angle = ((i - 1) / (graphNodes.length - 1)) * Math.PI * 2;
            graphNodes[i].x = graphCanvas.width / 2 + Math.cos(angle) * radius;
            graphNodes[i].y = graphCanvas.height / 2 + Math.sin(angle) * radius;
        }
    }

    function updateHierarchicalLayout() {
        graphNodes[0].x = graphCanvas.width / 2;
        graphNodes[0].y = 50;

        const levels = Math.ceil(Math.sqrt(graphNodes.length - 1));
        const spacingX = graphCanvas.width / (levels + 1);
        const spacingY = (graphCanvas.height - 100) / levels;

        for (let i = 1; i < graphNodes.length; i++) {
            const level = Math.floor((i - 1) / levels);
            const pos = (i - 1) % levels;
            graphNodes[i].x = spacingX * (pos + 1);
            graphNodes[i].y = 50 + spacingY * (level + 1);
        }
    }

    function renderGraph() {
        if (!graphCtx || !graphCanvas) return;

        graphCtx.clearRect(0, 0, graphCanvas.width, graphCanvas.height);

        if (graphNodes.length === 0) {
            graphCtx.fillStyle = '#666';
            graphCtx.font = '16px sans-serif';
            graphCtx.textAlign = 'center';
            graphCtx.fillText('Search for a word to see the relationship graph', graphCanvas.width / 2, graphCanvas.height / 2);
            return;
        }

        const nodeRadius = 25;

        graphEdges.forEach(edge => {
            const source = graphNodes.find(n => n.id === edge.source);
            const target = graphNodes.find(n => n.id === edge.target);
            if (!source || !target) return;

            graphCtx.beginPath();
            graphCtx.moveTo(source.x, source.y);
            graphCtx.lineTo(target.x, target.y);
            graphCtx.strokeStyle = edge.type === 'false_friend' ? '#e74c3c' : '#ccc';
            graphCtx.lineWidth = 2;
            graphCtx.stroke();
        });

        graphNodes.forEach((node, i) => {
            let fillStyle = '#3498db';
            if (node.type === 'primary') fillStyle = '#3498db';
            else if (node.type === 'false_friend') fillStyle = '#e74c3c';
            else fillStyle = '#2ecc71';

            graphCtx.beginPath();
            graphCtx.arc(node.x, node.y, nodeRadius, 0, Math.PI * 2);
            graphCtx.fillStyle = fillStyle;
            graphCtx.fill();

            graphCtx.strokeStyle = '#fff';
            graphCtx.lineWidth = 2;
            graphCtx.stroke();

            graphCtx.fillStyle = '#fff';
            graphCtx.font = '12px sans-serif';
            graphCtx.textAlign = 'center';
            graphCtx.textBaseline = 'middle';

            const label = node.label.length > 8 ? node.label.substring(0, 6) + '...' : node.label;
            graphCtx.fillText(label, node.x, node.y);
        });
    }

    function updateGraphLayout() {
        if (currentEntry) {
            nodePositions = {};
            updateGraph(currentEntry);
        }
    }

    function handleGraphMouseDown(event) {
        const rect = graphCanvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        hoveredNode = findNodeAtPosition(x, y);
        if (hoveredNode) {
            selectedNode = hoveredNode;
            graphCanvas.style.cursor = 'grabbing';
        }
    }

    function handleGraphMouseMove(event) {
        const rect = graphCanvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        hoveredNode = findNodeAtPosition(x, y);

        if (hoveredNode) {
            graphCanvas.style.cursor = 'pointer';
            announce('Node: ' + hoveredNode.label);
        } else {
            graphCanvas.style.cursor = 'default';
        }
    }

    function handleGraphMouseUp() {
        selectedNode = null;
        graphCanvas.style.cursor = hoveredNode ? 'pointer' : 'default';
    }

    function handleGraphMouseLeave() {
        hoveredNode = null;
        selectedNode = null;
    }

    function handleGraphClick(event) {
        const rect = graphCanvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const node = findNodeAtPosition(x, y);
        if (node) {
            if (node.id === 'primary' && currentEntry) {
                return;
            }

            const relIndex = parseInt(node.id.replace('rel-', ''));
            if (!isNaN(relIndex) && currentEntry && currentEntry.relations[relIndex]) {
                const rel = currentEntry.relations[relIndex];
                const newEntry = findEntry(rel.word);
                if (newEntry) {
                    $('#word-search').value = rel.word;
                    currentEntry = newEntry;
                    displayWord(newEntry);
                }
            }
        }
    }

    function findNodeAtPosition(x, y) {
        const nodeRadius = 25;
        return graphNodes.find(node => {
            const dx = node.x - x;
            const dy = node.y - y;
            return Math.sqrt(dx * dx + dy * dy) <= nodeRadius;
        });
    }

    function exploreRandomWord() {
        if (!linguisticData) {
            announce('Database not loaded yet');
            return;
        }

        const activeLanguages = getActiveLanguages();
        const filteredEntries = linguisticData.entries.filter(entry =>
            activeLanguages.has(entry.language.toLowerCase())
        );

        const randomIndex = Math.floor(Math.random() * filteredEntries.length);
        const randomEntry = filteredEntries[randomIndex];

        $('#word-search').value = randomEntry.word;
        currentEntry = randomEntry;
        displayWord(randomEntry);
        announce('Random word: ' + randomEntry.word + ' (' + randomEntry.language + ')');
    }

    function showNotFound() {
        $('#primary-word').textContent = 'Word not found';
        $('#primary-language').textContent = '-';
        $('#primary-meaning').textContent = 'Word not found in dataset';
        $('#root-origin').textContent = '-';
        $('#root-word').textContent = '-';

        $('#cognate-cards').innerHTML = '<p class="placeholder-text">Word not found in dataset</p>';
        $('#false-friends-cards').innerHTML = '<p class="placeholder-text">Word not found in dataset</p>';
        $('#etymology-tree').innerHTML = '<p class="placeholder-text">Word not found in dataset</p>';
        $('#borrowing-flow').innerHTML = '<p class="placeholder-text">Word not found in dataset</p>';

        graphNodes = [];
        graphEdges = [];
    }

    function animateCards(container) {
        const cards = container.querySelectorAll('.relation-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }

    function announce(message) {
        const announcer = document.getElementById('aria-announcer');
        if (announcer) {
            announcer.textContent = message;
        } else {
            const liveRegion = document.createElement('div');
            liveRegion.id = 'aria-announcer';
            liveRegion.setAttribute('role', 'status');
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.className = 'visually-hidden';
            liveRegion.textContent = message;
            document.body.appendChild(liveRegion);
        }
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();