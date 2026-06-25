import './style.css';
import adToBs from './functions/AdToBs';
import adToBsName from './functions/AdToBsName';
import bsToAd from './functions/BsToAd';
import calculateAge from './functions/ageCalculator';
import { getFromToByRange, nepaliTimeStamp, timeStamp } from './functions/dateTime';

// React Components
export { default as NepaliDatePicker } from './components/NepaliDatePicker';

export { default as NepaliDateRangePicker } from './components/NepaliDateRangePicker';

export { default as DateRangeFilterNepali } from './components/DateRangeFilterNepali';

// Mantine-style Components
export * from './components/mantine';

// Utility Functions
export { adToBs, bsToAd, calculateAge , getFromToByRange , timeStamp , nepaliTimeStamp , adToBsName };
