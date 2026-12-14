import { createSelector } from '@reduxjs/toolkit';
import { RootState } from 'store';
import { Country } from 'types';

export const selectCountriesInfo = createSelector(
	[
		(state: RootState) => state.countries.status,
		(state: RootState) => state.countries.error,
		(state: RootState) => state.countries.list.length,
	],
	(status, error, qty) => ({ status, error, qty }),
);

export const selectAllCountries = (state: RootState) => state.countries.list;

export const selectVisibleCountries = createSelector(
	[
		selectAllCountries,
		(_state: RootState, controls: { search?: string; region?: string }) => controls,
	],
	(list, { search = '', region = '' }) =>
		list.filter(
			(country: Country) =>
				country.name.toLowerCase().includes(search.toLowerCase()) &&
				country.region.includes(region),
		),
);
