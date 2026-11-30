// Ability score fields, keyed by the server's field names
// TODO: add an `index` to each entry matching the server's ability_index
//       ("str", "dex", "con", "int", "wis", "cha") so skills can find their score
const ABILITY_SCORES = [
    { field: "strength_score", label: "Strength", abbreviation: "STR"},
    { field: "dexterity_score", label: "Dexterity", abbreviation: "DEX"},
    { field: "constitution_score", label: "Constitution", abbreviation: "CON"},
    { field: "intelligence_score", label: "Intelligence", abbreviation: "INT"},
    { field: "wisdom_score", label: "Wisdom", abbreviation: "WIS"},
    { field: "charisma_score", label: "Charisma", abbreviation: "CHA"}
]

// D&D ability modifier: 10-11 is +0, each 2 points above or below changes it by 1
function getAbilityModifier(score) {
    return Math.floor((score - 10) / 2)
}

// Show modifiers the way a character sheet does: +2, +0, -1
function formatModifier(modifier) {
    return modifier >= 0 ? `+${modifier}` : String(modifier)
}

// Find the sheet field for an ability index, e.g. "dex" -> "dexterity_score"
function getAbilityScoreField(abilityIndex) {
    const fieldName = ABILITY_SCORES.find(ability => ability.abbreviation.toLowerCase() === abilityIndex)
    if(!fieldName){
        return undefined
    }

    return fieldName.field
}

// Proficiency bonus from total character level: +2 at levels 1-4, rising by 1 every 4 levels
function getProficiencyBonus(totalLevel) {
    if(totalLevel == 0){
        return 2
    }
    
    return Math.ceil(totalLevel / 4) + 1
}

// Skill bonus: ability modifier, plus the proficiency bonus once if proficient
// or twice with expertise
function getSkillBonus(score, proficiencyBonus, proficient, expertise) {
    // How many times the proficiency bonus applies; expertise implies proficiency
    let multiplier = 0

    if (expertise) {
        multiplier = 2
    }
    else if (proficient) {
        multiplier = 1
    }

    return getAbilityModifier(score) + proficiencyBonus * multiplier
}

export {
    ABILITY_SCORES,
    getAbilityModifier,
    formatModifier,
    getAbilityScoreField,
    getProficiencyBonus,
    getSkillBonus
}
