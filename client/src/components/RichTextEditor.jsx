import React,{useRef,useEffect} from 'react';
import {Bold,Italic,Underline,List,Link as LinkIcon,Heading2,Undo,Redo} from 'lucide-react';

const commands=[
 {label:'Bold',icon:Bold,cmd:'bold'},
 {label:'Italic',icon:Italic,cmd:'italic'},
 {label:'Underline',icon:Underline,cmd:'underline'},
 {label:'Heading',icon:Heading2,cmd:'formatBlock',value:'h3'},
 {label:'Bullet list',icon:List,cmd:'insertUnorderedList'},
 {label:'Undo',icon:Undo,cmd:'undo'},
 {label:'Redo',icon:Redo,cmd:'redo'}
];
export default function RichTextEditor({value='',onChange,placeholder='Write your content…',id='rich-content'}){
 const editor=useRef(null);
 useEffect(()=>{if(editor.current&&editor.current.innerHTML!==(value||''))editor.current.innerHTML=value||'';},[value]);
 function run(cmd,val){editor.current?.focus();if(cmd==='createLink'){const url=window.prompt('Enter link URL (https://)');if(url)document.execCommand(cmd,false,url);}else document.execCommand(cmd,false,val);onChange?.(editor.current?.innerHTML||'');}
 return <div className="rte" id={id}>
  <div className="rte-toolbar" role="toolbar" aria-label="Text formatting">
   {commands.map(({label,icon:Icon,cmd,value:val})=><button type="button" key={label} title={label} aria-label={label} onMouseDown={e=>e.preventDefault()} onClick={()=>run(cmd,val)}><Icon size={16}/></button>)}
   <button type="button" title="Insert link" aria-label="Insert link" onMouseDown={e=>e.preventDefault()} onClick={()=>run('createLink')}><LinkIcon size={16}/></button>
  </div>
  <div ref={editor} className="rte-editable" contentEditable role="textbox" aria-multiline="true" data-placeholder={placeholder} onInput={e=>onChange?.(e.currentTarget.innerHTML)}/>
 </div>;
}
