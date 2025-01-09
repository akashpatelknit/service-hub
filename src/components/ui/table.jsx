import { cn } from '../../lib/utils'

const Table = ({ columns = [], dataSource = [], className }) => {
    return (
        <div className={cn('relative overflow-x-auto bg-cardbg rounded-bl-3xl rounded-br-3xl rounded-3xl', className)}>
            <table className="w-full text-sm text-left rtl:text-center ">
                {/* Table Header */}
                <thead className="bg-card-bg border-b ml-3">
                    <tr>
                        {columns.map((col) => (
                            <th
                                key={col.key}
                                scope="col"
                                className="py-3 text-[17px] font-medium pl-3">
                                {col.title}
                            </th>
                        ))}
                    </tr>
                </thead>

                {/* Table Body */}
                <tbody>
                    {dataSource.map((record, rowIndex) => (
                        <tr
                            key={rowIndex}
                            className="bg-cardbg border-b text-left">
                            {columns.map((col) => (
                                <td
                                    key={col.key}
                                    className="px-3 py-4 text-[#8F93A9] font-lexend font-normal text-[16px]">
                                    {col.render ? col.render(record[col.dataIndex], record) : record[col.dataIndex]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Table
