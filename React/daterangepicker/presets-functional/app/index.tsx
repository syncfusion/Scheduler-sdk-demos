import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect , useState , useMemo } from 'react';
import { updateSampleSection } from './sample-base';
import { DateRangePickerComponent, PresetsDirective, PresetDirective } from '@syncfusion/ej2-react-calendars';


const getInitialLabels = (culture: string) => {
  const labels = {
    en: {
      thisWeek: "This Week",
      thisMonth: "This Month",
      lastMonth: "Last Month",
      lastYear: "Last Year",
    },
    de: {
      thisWeek: "Diese Woche",
      thisMonth: "Dieser Monat",
      lastMonth: "Letzter Monat",
      lastYear: "Letztes Jahr",
    },
    "fr-CH": {
      thisWeek: "Cette semaine",
      thisMonth: "Ce mois-ci",
      lastMonth: "Le mois dernier",
      lastYear: "L'année dernière",
    },
    ar: {
      thisWeek: "هذا الأسبوع",
      thisMonth: "هذا الشهر",
      lastMonth: "الشهر الماضي",
      lastYear: "السنة الماضية",
    },
    zh: {
      thisWeek: "本周",
      thisMonth: "本月",
      lastMonth: "上个月",
      lastYear: "去年",
    },
  };

  return labels[culture] || labels.en;
};

const Presets = () => {
        // Cast the element to the correct type
        const currentCultureElement = document.getElementById("sb-setting-culture_hidden") as HTMLSelectElement | null;
        const currentCulture = currentCultureElement?.value || "en";
        const [labels] = useState(() => getInitialLabels(currentCulture));

        const dates = useMemo(() => {
            const today = new Date();

            const weekStart = new Date(today);
            weekStart.setDate(today.getDate() - ((today.getDay() + 7) % 7));

            const weekEnd = new Date(weekStart);
            weekEnd.setDate(weekStart.getDate() + 6);

            const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
            const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);

            const lastStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
            const lastEnd = new Date(today.getFullYear(), today.getMonth(), 0);

            const yearStart = new Date(today.getFullYear() - 1, 0, 1);
            const yearEnd = new Date(today.getFullYear() - 1, 11, 31);

            return { weekStart, weekEnd, monthStart, monthEnd, lastStart, lastEnd, yearStart, yearEnd };
          }, [labels]);

    useEffect(() => {
        updateSampleSection();
        }, []);

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='datepicker-control-section'>
                    <DateRangePickerComponent placeholder='Select a range'>
                        <PresetsDirective >
                            <PresetDirective label={labels.thisWeek} start={dates.weekStart} end={dates.weekEnd}></PresetDirective>
                            <PresetDirective label={labels.thisMonth} start={dates.monthStart} end={dates.monthEnd}></PresetDirective>
                            <PresetDirective label={labels.lastMonth} start={dates.lastStart} end={dates.lastEnd}></PresetDirective>
                            <PresetDirective label={labels.lastYear} start={dates.yearStart} end={dates.yearEnd}></PresetDirective>
                        </PresetsDirective>
                    </DateRangePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default Presets;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Presets />);