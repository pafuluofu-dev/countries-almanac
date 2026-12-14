import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Country, Extra, Status } from 'types';

export const loadCountries = createAsyncThunk<
	{ data: Country[] },
	undefined,
	{ state: { countries: CountrySlice }; extra: Extra; rejectValue: string }
>(
	'@@countries/load-countries',
	async (_, { extra: { client }, rejectWithValue }) => {
		try {
			const response = await client.get<Country[]>(
				`${process.env.PUBLIC_URL}/countries.json`,
			);
			return { data: response.data };
		} catch (error) {
			if (error instanceof Error) {
				return rejectWithValue(error.message);
			}
			return rejectWithValue('Server Error!');
		}
	},
	{
		condition: (_, { getState }) => {
			const {
				countries: { status },
			} = getState();

			if (status === 'loading') {
				return false;
			}
		},
	},
);

type CountrySlice = {
	status: Status;
	error: string | null;
	list: Country[];
};

const initialState: CountrySlice = {
	status: 'idle',
	error: null,
	list: [],
};

const countrySlice = createSlice({
	name: '@@countries',
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(loadCountries.pending, (state) => {
				state.status = 'loading';
				state.error = null;
			})
			.addCase(loadCountries.rejected, (state, action) => {
				state.status = 'rejected';
				state.error =
					action.payload || "Can't load countries. Try again later.";
			})
			.addCase(loadCountries.fulfilled, (state, action) => {
				state.status = 'received';
				state.list = action.payload.data;
			});
	},
});

export const countryReducer = countrySlice.reducer;
