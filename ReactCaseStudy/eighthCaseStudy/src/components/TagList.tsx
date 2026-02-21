import React, { memo, useMemo } from "react";



type TagListProps = {
    tags: string[];
    filter: string;
};


const TagList = memo(({ tags, filter }:TagListProps) => {


  console.log('testing rendering of tagList.....');

  const filteredTags = useMemo(() => {
    return tags.filter(tag =>
      tag.toLowerCase().includes(filter.toLowerCase())
    );
  }, [tags, filter]);

  return (
    <ul>
      {filteredTags.map((tag:any, i:number) => (
        <li key={i}>{tag}</li>
      ))}
    </ul>
  );
});

export default TagList;