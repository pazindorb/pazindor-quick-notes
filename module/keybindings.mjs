import { openMyJournal, openQuickNote } from "./notes-manager.mjs";

export function registerKeybindings() {

  game.keybindings.register("pazindor-quick-notes", "quickNote", {
    name: "PQN.title.quickNote",
    editable: [{key: "KeyQ", modifiers: ['Shift']}],
    onDown: () => openQuickNote(),
    precedence: CONST.KEYBINDING_PRECEDENCE.NORMAL,
  });

  game.keybindings.register("pazindor-quick-notes", "myJournal", {
    name: "PQN.title.myJournal",
    editable: [{key: "KeyZ", modifiers: ['Shift']}],
    onDown: () => openMyJournal(),
    precedence: CONST.KEYBINDING_PRECEDENCE.NORMAL,
  });
}