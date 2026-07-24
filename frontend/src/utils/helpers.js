export const formatDate=(date)=>{

return new Date(date).toLocaleString();

}

export const truncateText=(text,length=80)=>{

if(text.length<=length){

return text;

}

return text.substring(0,length)+"...";

}