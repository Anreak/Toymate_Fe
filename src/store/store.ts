import {type PersistConfig, persistReducer, persistStore} from "redux-persist";
import autoMergeLevel2 from "redux-persist/es/stateReconciler/autoMergeLevel2";
import {combineReducers} from "redux";
import authReducer, {type IAuthState} from "./reducers/auth.ts";
import {configureStore} from "@reduxjs/toolkit";
import localStorage from "redux-persist/lib/storage";

export interface IAppState {
    auth: IAuthState;
}

const persistConfig: PersistConfig<IAppState> = {
    key: "root",
    storage: localStorage,
    blacklist: [],
    stateReconciler: autoMergeLevel2,
};

const rootReducers = combineReducers({
    auth: authReducer.reducer,
});

export const store = configureStore({
    reducer: persistReducer(persistConfig, rootReducers),
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export const persistor = persistStore(store);
