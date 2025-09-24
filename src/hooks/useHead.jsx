import { useEffect } from "react"

const useHead = ({ title, metaDescripcion }) => {
    useEffect(() => {
        if (title) {
            document.title = title
        }
        if (metaDescripcion){   
            let metaTag = document.querySelector("meta[name='description']")
            if(!metaTag){
                metaTag = document.createElement("meta")
                metaTag.name = "description"
                document.head.appendChild(metaTag)
            }
            metaTag.content = metaDescripcion
        }
    }, [title, metaDescripcion])
}


export default useHead