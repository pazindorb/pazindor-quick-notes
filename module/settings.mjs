export function registerModuleSettings() {
  game.settings.register("pazindor-quick-notes", "fontColor", {
    name: "PQN.settings.fontColor",
    scope: "user",
    config: true,
    default: null,
    type: new foundry.data.fields.ColorField({nullable: true})
  });

  game.settings.register("pazindor-quick-notes", "background", {
    name: "PQN.settings.background",
    scope: "user",
    config: true,
    default: null,
    type: new foundry.data.fields.ColorField({nullable: true})
  });

  game.settings.register("pazindor-quick-notes", "fontSize", {
    name: "PQN.settings.fontSize",
    scope: "user",
    config: true,
    default: null,
    type: Number
  });

  game.settings.register("pazindor-quick-notes", "fontFamily", {
    name: "PQN.settings.fontFamily",
    scope: "user",
    config: true,
    type: new foundry.data.fields.StringField({
      nullable: true,
      blank: true,
      initial: null,
      choices: getFontChoices
    })
  });
}

function getFontChoices() {
  const FontConfig = foundry.applications.settings.menus.FontConfig;
  return FontConfig.getAvailableFontChoices();
}