import React, { useState } from 'react';
import { DateRangeFilterNepali, NepaliDatePicker, NepaliDateRangePicker } from '../src/index';

function App() {
  const [ value1, setValue1 ] = useState<string | null>(null);
  const [ value2, setValue2 ] = useState<[string | null, string | null]>([null, null]);
  const [ value3, setValue3 ] = useState<[string | null, string | null]>([null, null]);
  return (
    <>
   <div>
   {value1}
   <NepaliDatePicker value={value1} onChange={(value) => setValue1(value)}/>
   </div>
    <div>
      {value2[0]} - {value2[1]}
      <NepaliDateRangePicker value={value2} onChange={(value) => setValue2(value)} returnType='ad' />
    </div>
    <div>
      {value3[0]} - {value3[1]}
      <DateRangeFilterNepali value={value3} onChange={(value) => setValue3(value)} />
    </div>
    </>
  );
}

export default App;

