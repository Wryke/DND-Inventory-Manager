import {
    addCharacterSkill,
    updateCharacterSkillExpertise,
    removeCharacterSkill
} from "../../api/characterTraits"
import useTraitRequest from "./useTraitRequest"

// Every skill is listed. Proficient adds or removes the character's skill row;
// Expertise needs proficiency, so it stays disabled until the skill is proficient.
function SkillsSection({ characterName, skills, skillOptions, onChange }) {

    // --- State ---
    const { busy, error, run } = useTraitRequest()

    // --- Derived Data ---

    // The character's skill rows, looked up by skill id
    const ownedSkills = new Map(skills.map((skill) => [skill.skill_id, skill]))

    // --- Event Handlers ---
    function handleProficiencyChange(skillId, proficient) {
        run(async () => {
            if (proficient) {
                onChange(await addCharacterSkill(characterName, skillId))
            }
            else {
                // Removing proficiency also removes expertise
                const result = await removeCharacterSkill(characterName, skillId)

                onChange(result.skills)
            }
        })
    }

    function handleExpertiseChange(skillId, expertise) {
        run(async () => {
            onChange(await updateCharacterSkillExpertise(characterName, skillId, expertise))
        })
    }

    // --- Render ---
    return (
        <section className="character-sheet-section">
            <h2>Skills</h2>

            <table className="skill-table">
                <thead>
                    <tr>
                        <th scope="col">Skill</th>
                        <th scope="col">Ability</th>
                        <th scope="col">Proficient</th>
                        <th scope="col">Expertise</th>
                    </tr>
                </thead>

                <tbody>
                    {skillOptions.map((option) => {
                        const ownedSkill = ownedSkills.get(option.skill_id)
                        const isProficient = ownedSkill !== undefined
                        const hasExpertise = ownedSkill?.expertise === 1

                        return (
                            <tr
                                key={option.skill_id}
                                className={isProficient ? "skill-proficient" : ""}
                            >
                                <th scope="row">{option.skill_name}</th>

                                <td title={option.ability_name}>
                                    {option.ability_index.toUpperCase()}
                                </td>

                                <td>
                                    <input
                                        type="checkbox"
                                        aria-label={`${option.skill_name} proficiency`}
                                        checked={isProficient}
                                        onChange={(event) => {
                                            handleProficiencyChange(option.skill_id, event.target.checked)
                                        }}
                                        disabled={busy}
                                    />
                                </td>

                                <td>
                                    <input
                                        type="checkbox"
                                        aria-label={`${option.skill_name} expertise`}
                                        checked={hasExpertise}
                                        onChange={(event) => {
                                            handleExpertiseChange(option.skill_id, event.target.checked)
                                        }}
                                        disabled={busy || !isProficient}
                                    />
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>

            {error && <p role="alert" className="trait-error">{error}</p>}
        </section>
    )
}

export default SkillsSection
