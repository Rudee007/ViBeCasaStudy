
import React, { useState,memo } from "react"

type TagInput = {
    onAddTag: (tag: string) => void;
}

const TagInput = memo(({onAddTag}:TagInput) => {

    const [value, setValue] = useState("");

    console.log('testing render of taginput')

    return(

        <div>

            <input
            value={value}
            onChange={e => setValue(e.target.value)}
            placeholder="add tag"
            />

            <button
            onClick={() => {
                onAddTag(value);
                setValue("")
            }}

            >ADD Tag</button>
        </div>
    )

})

export default TagInput;