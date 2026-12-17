import { registerKeybindings } from "./keybindings.mjs";
import { openMyJournal, openQuickNote, registerModuleSocket } from "./notes-manager.mjs";
import { registerModuleSettings } from "./settings.mjs";

Hooks.once('init', () => {
  registerModuleSettings();
  registerKeybindings();
});

Hooks.on("ready", () => {
  createQuickNotesButtons();
  registerModuleSocket();
  if (game.user.isGM) createQuickNotesFolder();

  game.pazindorQuickNotes = {
    changeMyQuickNotePageId: (newId) => game.user.update({["flags.quickNotes.mainPageId"]: newId}),
  }
});

function createQuickNotesButtons() {
  const quickNotesWrapper = document.createElement('aside');
  quickNotesWrapper.id = "pazindor-quick-notes";
  quickNotesWrapper.classList.add("faded-ui");
  
  const menu = document.createElement('menu');
  menu.classList.add("flexcol");
  menu.setAttribute('data-tooltip-direction', 'RIGHT');
  menu.setAttribute('data-application-part', 'layers');
  menu.style.gap= "5px";

  const quickNoteLabel = `${game.i18n.localize("PQN.title.quickNote")} (${_keybindToText(game.keybindings.get("pazindor-quick-notes", "quickNote"))})`;
  const myJournalLabel = `${game.i18n.localize("PQN.title.myJournal")} (${_keybindToText(game.keybindings.get("pazindor-quick-notes", "myJournal"))})`;
  menu.appendChild(_button("my-journal-button", "fa-book-open", myJournalLabel, openMyJournal));
  menu.appendChild(_button("quick-note-button", "fa-notes", quickNoteLabel, openQuickNote));

  const ulLeftColumn = document.querySelector('#ui-left').querySelector('#ui-left-column-1');
  const players = ulLeftColumn.querySelector("#players");
  if (ulLeftColumn && players) {
    quickNotesWrapper.appendChild(menu);
    ulLeftColumn.insertBefore(quickNotesWrapper, players);
  }
}

function createQuickNotesFolder() {
  const exists = game.folders.find(f => f.name === "Quick Notes" && f.type === "JournalEntry");
  if (exists) return;

  Folder.create({
    name: "Quick Notes",
    type: "JournalEntry",
    color: "#611b00",
    sorting: "m"
  });
}

function _button(id, icon, title, func) {
  const button = document.createElement('button');
  button.id = id;
  button.classList.add(icon, "fa-solid", "quick-notes", "ui-control", "layer", "icon");
  button.setAttribute('aria-label', title);
  button.setAttribute('data-tooltip', '');
  button.addEventListener('click', () => func());

  const wrapper = document.createElement('li');
  wrapper.appendChild(button);
  return wrapper;
}

function _keybindToText(keybind) {
  if (!keybind) return "";
  if (!keybind[0]) return "";
  let humanized = foundry.applications.sidebar.apps.ControlsConfig.humanizeBinding(keybind[0]);
  humanized = humanized.replace("Control", "Ctrl");
  return humanized;
}