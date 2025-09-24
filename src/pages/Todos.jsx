import { useEffect, useState } from "react";
import "../styles/pages/todos.css"
import useGlobalReducer from "../hooks/useGlobalReducer"
import { getAllTask } from "../services/apiTodos";
import useHead from "../hooks/useHead";


const initialStateTask = {
    label: "",
    is_done: false
}

const URL_BASE_TODO = "https://playground.4geeks.com/todo"

const Todos = () => {
    useHead({ title: "Todos | lista de tareas" })

    const { store, dispatch } = useGlobalReducer()

    const [task, setTask] = useState(initialStateTask)
    const [taskList, setTaskList] = useState([])
    const [filter, setFilter] = useState("all")


    const filteredTask = store.todos.filter((item) => {
        if (filter === "all") return true
        if (filter === "active") return !item.is_done
        if (filter === "completed") return item.is_done
    })


    const handleChange = (event) => {
        setTask({
            ...task,
            [event.target.name]: event.target.value

        })
    }



    const createUser = async () => {
        try {
            const response = await fetch(`${URL_BASE_TODO}/users/deimian`, {
                method: "POST"
            })

            if (response.ok) {
                getAllTask()
            }

        } catch (error) {
            console.log(error)
        }
    }

    window.document.title = "Todos de Deimian"


    const saveTask = async (event) => {
        if (event.key === "Enter" && task.label.trim() !== "") {

            const response = await fetch(`${URL_BASE_TODO}/todos/deimian`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(task)
            })

            if (response.ok) {
                // const responseTodos = await getAllTask()
                // dispatch({type: "SET_ALL_TASK", payload: responseTodos })
                const data = await response.json()
                dispatch({type: "ADD_TASK", payload: data })
            }

            setTask(initialStateTask)
        }
    }


    const deleteTask = async (id) => {
        try {
            const response = await fetch(`${URL_BASE_TODO}/todos/${id}`, {
                method: "DELETE",

            })
            if (response.ok) {
                getAllTask()
            }

        } catch (error) {
            console.log(error)
        }
    }

    const deleteUser = async () => {
        try {
            const response = await fetch(`${URL_BASE_TODO}/users/deimian`, {
                method: "DELETE"
            })
            if (response.ok) {
                getAllTask()
            }
        } catch (error) {
            console.log(error)
        }
    }


    const deleteAllTask = async () => {
        try {
            store.todos.forEach((item) => (

                deleteTask(item.id)
            ))
        } catch (error) {
            console.log(error)
        }
    }

    const toggleTask = async (data) => {
        try {
            const response = await fetch(`${URL_BASE_TODO}/todos/${data.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    is_done: !data.is_done
                })
            })

            if (response.ok) {
                getAllTask()
            }

        } catch (error) {
            console.log(error)
        }
    }


    useEffect(() => {
        getAllTask()
    }, [])

    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-12 col-md-7 col-lg-6">
                    <h1 className="display-1 text-center todo__title-main">
                        TODOS
                    </h1>

                    <div className="border">
                        <form
                            onSubmit={(event) => event.preventDefault()}
                        >
                            <input
                                type="text"
                                placeholder="What needs tobe done?"
                                name="label"
                                className="todo-input"
                                value={task.label}
                                onChange={handleChange}
                                onKeyDown={saveTask}
                            />
                        </form>
                        <ul className="todo__task-list">
                            {
                                filteredTask.map((item) => {
                                    return (
                                        <li key={item.id}>
                                            {item.label}
                                            <div>
                                                <span>
                                                    <input
                                                        type="checkbox"
                                                        checked={item.is_done}
                                                        onChange={() => toggleTask(item)}

                                                    />
                                                </span>
                                                <span
                                                    onClick={() => deleteTask(item.id)}
                                                >
                                                    x
                                                </span>
                                            </div>
                                        </li>
                                    )
                                })
                            }
                        </ul>
                        <span className="all-task-info">
                            {
                                `${store.todos.length} item left`
                            }
                        </span>
                    </div>
                    <div className="decoration">
                        <div></div>
                        <div></div>
                    </div>
                </div>
                <div className="todo__footer">
                    <div className="todo__footer w-100">
                        <span
                            onClick={() => setFilter("all")}
                            className={filter === "all" ? "active-filter" : ""}
                        >
                            All
                        </span>
                        <span
                            onClick={() => setFilter("active")}
                            className={filter === "active" ? "active-filter" : ""}
                        >
                            Active
                        </span>
                        <span
                            onClick={() => setFilter("completed")}
                            className={filter === "completed" ? "active-filter" : ""}
                        >
                            Completed
                        </span>
                    </div>

                </div>
                <div>
                    <button
                        className="mt-3 btn btn-danger"
                        onClick={deleteAllTask}
                    >Delete All Task</button>
                </div>

            </div>
        </div >
    );
};

export default Todos;