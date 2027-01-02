interface ILabelProps {
  /** Input과 연결 ID 값 */
  idFor: string;
  /** 라벨의 값 */
  value: string;
  /** 필수값 뱃지*/
  required?: boolean;
}
export default function Label({
  value,
  idFor,
  required = false,
  ...ars
}: ILabelProps) {
  return (
    <label
      htmlFor={idFor}
      className={`text-nowrap ${required && "before:content-['*'] before:text-red-500"}`}
      {...ars}
    >
      {value}
    </label>
  );
}
