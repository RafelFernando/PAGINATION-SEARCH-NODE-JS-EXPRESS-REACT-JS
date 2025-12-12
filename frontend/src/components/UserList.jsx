import react from 'react';
import { useState, useEffect } from 'react';
import axios from "axios";
import ReactPaginate from "react-paginate";

export default function UserList() {
    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(0);
    const [limit, setLimit] = useState(10);
    const [pages, setPages] = useState(0);
    const [rows, setRows] = useState(0);
    const [keyword, setKeyword] = useState("");
    const [query, setQuery] = useState("");

    useEffect(() => {
        getUsers();
    }, [page, keyword]);

    const getUsers = async () => {
        const response = await axios.get(
            `http://localhost:5000/api/v1/users?search_query=${keyword}&page=${page}&limit=${limit}`
        );
        setUsers(response.data.result)
        setPage(response.data.page)
        setPages(response.data.totalPage)
        setRows(response.data.totalRows)
    }

    const changePage = ({ selected }) => {
        setPage(selected);
    }

    const searchData = (e) => {
        e.preventDefault();
        setPage(0);
        setKeyword(query);
    }

    return (
        <div>
            <div>
                <div className="p-6 bg-gray-100 min-h-screen">
                    <form className="mb-4" onSubmit={searchData}>
                        <div className="flex gap-1">
                            <div className="control w-full">
                                <input
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    type="text"
                                    placeholder="Cari disini"
                                    className="w-full px-4 py-2 border rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="control">
                                <button
                                    type="submit"
                                    className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
                                >
                                    Search
                                </button>
                            </div>
                        </div>
                    </form>

                    <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
                        <thead className="bg-blue-600 text-white">
                            <tr>
                                <th className="px-4 py-2 text-left">ID</th>
                                <th className="px-4 py-2 text-left">Name</th>
                                <th className="px-4 py-2 text-left">Email</th>
                                <th className="px-4 py-2 text-left">Gender</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map(user => (
                                <tr key="{user.id}" className="border-b hover:bg-gray-50">
                                    <td className="px-4 py-2">{user.id}</td>
                                    <td className="px-4 py-2">{user.name}</td>
                                    <td className="px-4 py-2">{user.email}</td>
                                    <td className="px-4 py-2">{user.gender}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <p>Total Rows : {rows} Page : {rows ? page + 1 : 0} of {pages} </p>
                    <nav key={rows} className="pagination flex justify-center mt-6" role="navigation" aria-label="pagination">
                        <ReactPaginate
                            previousLabel={"< Prev"}
                            nextLabel={"Next >"}
                            pageCount={pages}
                            onPageChange={changePage}
                            containerClassName="flex items-center space-x-2"
                            pageLinkClassName="px-3 py-1 border rounded hover:bg-blue-500 hover:text-white transition"
                            activeClassName="bg-blue-600 text-white"
                            activeLinkClassName="px-3 py-1 border rounded bg-blue-600 text-white"
                            previousClassName="px-3 py-1 border rounded hover:bg-gray-200 transition"
                            nextClassName="px-3 py-1 border rounded hover:bg-gray-200 transition"
                            disabledClassName="opacity-50 cursor-not-allowed"
                        />
                    </nav>

                </div>
            </div>
        </div>
    );
}