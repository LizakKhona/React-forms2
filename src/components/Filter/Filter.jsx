import "./Filter.css"

export const Filter = ({ value, onChangeFilter }) => (
  <label className="label">
    Фільтр по назві задачі
    <input type="text" value={value} onChange={onChangeFilter}/>
  </label>
)