// File: dashboardStore.js

// dashboardStore.js
const initialState = {
    widgets: [],
    layout: [],
    loading: false,
    error: null
};

// Action Types
const ADD_WIDGET = 'ADD_WIDGET';
const REMOVE_WIDGET = 'REMOVE_WIDGET';
const UPDATE_LAYOUT = 'UPDATE_LAYOUT';
const SET_LOADING = 'SET_LOADING';
const SET_ERROR = 'SET_ERROR';

// Action Creators
export const addWidget = (widget) => ({ type: ADD_WIDGET, payload: widget });
export const removeWidget = (widgetId) => ({ type: REMOVE_WIDGET, payload: widgetId });
export const updateLayout = (layout) => ({ type: UPDATE_LAYOUT, payload: layout });
export const setLoading = (loading) => ({ type: SET_LOADING, payload: loading });
export const setError = (error) => ({ type: SET_ERROR, payload: error });

// Reducer
export const dashboardReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_WIDGET:
            return { ...state, widgets: [...state.widgets, action.payload] };
        case REMOVE_WIDGET:
            return { ...state, widgets: state.widgets.filter(w => w.id !== action.payload) };
        case UPDATE_LAYOUT:
            return { ...state, layout: action.payload };
        case SET_LOADING:
            return { ...state, loading: action.payload };
        case SET_ERROR:
            return { ...state, error: action.payload };
        default:
            return state;
    }
};
