import { useSelector } from 'react-redux';
import { useEffect } from 'react';

import { clearDetails, loadCountryByName } from './details-slice';
import { selectDetails } from './details-selectors';
import { loadCountries } from '../countries/countries-slice';
import { RootState, useAppDispatch } from 'store';

export const useDetails = (name: string) => {
	const dispatch = useAppDispatch();
	const details = useSelector(selectDetails);
	const countriesStatus = useSelector(
		(state: RootState) => state.countries.status,
	);

	useEffect(() => {
		if (countriesStatus === 'idle') {
			dispatch(loadCountries());
		} else if (countriesStatus === 'received') {
			dispatch(loadCountryByName(name));
		}

		return () => {
			dispatch(clearDetails());
		};
	}, [name, countriesStatus, dispatch]);

	return details;
};
