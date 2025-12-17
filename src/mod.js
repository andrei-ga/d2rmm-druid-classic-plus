const transformDuration = +config.transformDuration;

// ===== skills.txt =====
const skillsFilename = 'global\\excel\\skills.txt';
const skills = D2RMM.readTsv(skillsFilename);

skills.rows.forEach((row) => {
    if (row.skill === "Wearwolf" || row.skill === "Wearbear") {
        row.auralencalc = `${transformDuration}*25`;
    }
});

D2RMM.writeTsv(skillsFilename, skills);