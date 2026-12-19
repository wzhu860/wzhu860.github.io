// Layer the bridge, shells and reflections like a two-colour print.
export default function Harbour(){
  const arch = (x:number) => 103 + (x-345)**2 / 225
  return <svg viewBox="0 0 520 365" aria-hidden="true" fill="currentColor">
    <circle cx="300" cy="138" r="103" fill="#edab76"/>
    <path d="M8 259Q85 208 173 236T354 228Q432 202 516 248V265H8" opacity=".25"/>
    <g stroke="currentColor" fill="none">
      {[0,1,2].map(i=><path key={i} transform={['translate(120 96)','translate(160 75) scale(.7)','translate(86 65) scale(.58)'][i]} d="M0 0q11 -1 16 8q4 -10 16 -13" strokeWidth="2.5"/>)}
      {Array.from({length:28},(_,i)=>{
        const x=205+i*10,y=arch(x)
        return <path key={i} d={`M${x} 211V${y}l10 ${arch(x+10)-y+14}v-14L${x} ${y+14}Z`}/>
      })}
      <path d="M205 190Q345 16 485 190M205 204Q345 30 485 204M181 211H510" strokeWidth="5"/>
    </g>
    {[194,478].map(x=><path key={x} transform={`translate(${x} 0)`} d="M0 250L3 168H17L21 250Z"/>)}
    <path d="M34 257H307L288 268H50Z M56 255L73 243H266L289 255Z"/>
    {[[64,202,93],[94,153,125],[163,181,89],[280,209,-75],[214,197,-75]].map(([x,y,w],i)=>
      <g key={i} transform={`translate(${x} ${y}) scale(${w/100} ${(243-y)/100})`}>
        <path d="M0 0Q74 6 100 100H32Q29 48 0 0Z" fill="var(--paper)" stroke="currentColor" strokeWidth="2"/>
        <path d="M0 0Q46 44 53 100H32Q29 48 0 0M53 100Q66 52 100 100Z"/>
        {Array.from({length:8},(_,j)=><path key={j} d={`M0 0Q${46+3*j} ${44-4*j} ${54+j*6} 100`} fill="none" stroke="currentColor" opacity=".4"/>)}
      </g>)}
    <path d="M397 266h37l-7 6h-24zm17-3h-16l16-34zm3 0v-28l13 28z"/>
    {Array.from({length:150},(_,i)=><rect key={i} x={25+i*137%440} y={275+i*17%61} width={5+i*31%43} height="1.6" opacity={.8-i*17%61/82}/>)}
  </svg>
}
