import { useState, useEffect } from "react";

// Custom hook that syncs astate value to localStorage
// On mount, reads the existing stored value (falling back to `initialValue`)
// Any change to `value` is automatically persisted
//
// @param {string} key - localStorage key to read /write
// @param {*} initialValue - default value if nothing is stored yet
// @returns {[*, function]} - [value, setValue] tuple, like useState
export default function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : initialValue;
    });

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue];
}
