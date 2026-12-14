import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Country, Status } from 'types';
import { RootState } from 'store';

export const loadCountryByName = createAsyncThunk<
	{ data: Country[] },
	string,
	{ state: RootState; rejectValue: string }
>(
	'@@details/load-country-by-name',
	(name, { getState, rejectWithValue }) => {
		const country = getState().countries.list.find(
			(item) => item.name.toLowerCase() === name.toLowerCase(),
		);
		return country ? { data: [country] } : rejectWithValue('Country not found');
	},
);

export const loadNeighborsByBorder = createAsyncThunk<
	{ data: Country[] },
	string[],
	{ state: RootState }
>('@@details/load-neighbors', (borders, { getState }) => {
	const borderCodes = new Set(borders);
	const data = getState().countries.list.filter((country) =>
		borderCodes.has(country.alpha3Code),
	);
	return { data };
});

type DetailsSlice = {
	currentCountry: Country | null;
	neighbors: string[];
	status: Status;
	error: string | null;
};

const initialState: DetailsSlice = {
	currentCountry: null,
	neighbors: [],
	status: 'idle',
	error: null,
};

const detailsSlice = createSlice({
	name: '@@details',
	initialState,
	reducers: {
		clearDetails: () => initialState,
	},
	extraReducers: (builder) => {
		builder
			.addCase(loadCountryByName.pending, (state) => {
				state.status = 'loading';
				state.error = null;
			})
			.addCase(loadCountryByName.rejected, (state, action) => {
				state.status = 'rejected';
				state.error = action.payload || 'Failed to load country details';
			})
			.addCase(loadCountryByName.fulfilled, (state, action) => {
				state.status = 'idle';
				state.currentCountry = action.payload.data[0];
			})
			.addCase(loadNeighborsByBorder.fulfilled, (state, action) => {
				state.neighbors = action.payload.data.map((country) => country.name);
			});
	},
});

export const { clearDetails } = detailsSlice.actions;
export const detailsReducer = detailsSlice.reducer;
