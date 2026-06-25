export default function TimeInput({
    label,
    value,
    onChange,
}: {
    label: string;
    value: string | null;
    onChange: (val: string) => void;
}) {
    return (
        <div className="nepalidpck-timeinput-wrapper">
            <label className="nepalidpck-timeinput-label">{label}</label>
            <input
                type="time"
                value={value ?? ''}
                className="nepalidpck-timeinput-input"
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
}