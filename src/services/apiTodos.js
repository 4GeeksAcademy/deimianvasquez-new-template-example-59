const URL_BASE_TODO = "https://playground.4geeks.com/todo"

export const getAllTask = async () => {
        try {
            const response = await fetch(`${URL_BASE_TODO}/users/deimian`, {
                method: "GET"
            }) // por default hace GET

            const data = await response.json()

            if (response.ok) {
                return data.todos
            } else if (response.status == 404) {
                // createUser()
            } else {
                throw new Error("Error al crear el usuario")
            }

        } catch (error) {
            console.log(error)
        }
    }