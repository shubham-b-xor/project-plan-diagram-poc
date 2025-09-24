import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface uiScliceInterface {
    projectName: string;
}

export const initialState: uiScliceInterface = {
    projectName: 'Untitled Project 1'
}

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        updateProjectName: (state, action: PayloadAction<string | undefined>) => {
            state.projectName = action.payload ?? initialState.projectName;
        },
    }
})

export const { updateProjectName } = uiSlice.actions;

export default uiSlice.reducer;
