// Script

document.addEventListener("DOMContentLoaded", () => {
    console.log("Готово!");
});

const profile = {
    name: "Alex",
    age: 23,
    city: "Almaty",
    preferences: {
        theme: "light",
        language: "ru"
    }
}

console.log(profile);

function updateTheme(profile, theme) {
    const { preferences } = profile;
    return {
        ...profile,
        preferences: {
            ...preferences, 
            theme
        }
    }
}

const newProfile = updateTheme(profile, "dark");
const newPreferences = newProfile.preferences;

console.log(newProfile);
console.log(profile.preferences);
console.log(profile);
console.log(newPreferences);

console.log(profile === newProfile);
console.log(profile.preferences === newPreferences);