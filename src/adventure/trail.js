export function activeCourse(v,library,id){
  const course=library.find(c=>c.id===id)||library[v.notes.active26-1]||library[0];
  v.notes.active26=course.ci+1;
  return course;
}

// Longer units span pages. A page break alone is not a chapter finale.
export function trailPages(course){
  const pages=[];
  for(const row of course.lessons.slice(0,course.mainCount)){
    const last=pages.at(-1);
    if(!last||last.length===10||last[0].j!==row.j)pages.push([]);
    pages.at(-1).push(row);
  }
  return pages;
}
export function isBoss(course,row){
  return row.p+1===course.mainCount||course.lessons[row.p+1]?.j!==row.j||
    /debug|repair|bug hunt/i.test([row.kind,row.title,row.foundation?.mode].join(" "));
}
