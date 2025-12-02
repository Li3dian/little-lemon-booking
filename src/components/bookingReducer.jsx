
 * * @param {Date} date - The date to check times for.
 * @returns {Array<string>} A list of available times.
 */
export const fetchAPI = (date) => {
    // You would implement real logic here, e.g., filtering times based on the date.
    // For this step, we return a consistent array.
    return [
        "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"
    ];
};


// =================================================================
// 2. REDUCER FUNCTIONS
// =================================================================

/**
 * Initializes the available times by calling the API for today's date.
 * * @returns {Array<string>} The initial array of times.
 */
export const initializeTimes = () => {
    // 1. Create a Date object for today.
    const today = new Date();
    // 2. Call the API with today's date.
    return fetchAPI(today);
};


/**
 * Updates the available times based on the selected date from the action.
 * * @param {Array<string>} state - The current array of times (unused here, but required by reducer signature).
 * @param {object} action - The action object containing the selected date.
 * @returns {Array<string>} The newly fetched array of times.
 */
export const updateTimes = (state, action) => {
    // Check if the action type and date are present
    if (action.type === 'UPDATE_TIMES' && action.date) {
        // Pass the date from the action payload to the fetchAPI function
        return fetchAPI(action.date);
    }
    // Default fallback: return current state if the action is invalid or irrelevant
    return state;
};