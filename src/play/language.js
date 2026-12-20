// Original courses, workshops and visual labs store their teaching language differently.
export function courseLanguage(course){
  if(typeof course==="string")return course;
  const first=course?.lessons?.[0];
  return course?.lang||course?.base?.lessons[0]?.lang||first?.foundation?.task?.l?.lang||
    first?.model?.tasks[0]?.l?.lang||course?.name||"Python";
}
