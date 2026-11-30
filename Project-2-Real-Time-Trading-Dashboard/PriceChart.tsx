'use client';
import {useEffect,useRef} from 'react';
import * as d3 from 'd3';
export default function PriceChart({data}:{data:number[]}){
 const ref=useRef<SVGSVGElement>(null);
 useEffect(()=>{if(!ref.current||!data.length)return;const width=700,height=245,margin={top:12,right:18,bottom:24,left:58};const svg=d3.select(ref.current);svg.selectAll('*').remove();
 const x=d3.scaleLinear().domain([0,Math.max(data.length-1,1)]).range([margin.left,width-margin.right]);const extent=d3.extent(data) as [number,number];const pad=(extent[1]-extent[0])*.15||1;const y=d3.scaleLinear().domain([extent[0]-pad,extent[1]+pad]).range([height-margin.bottom,margin.top]);
 svg.attr('viewBox',`0 0 ${width} ${height}`).attr('preserveAspectRatio','none');svg.append('g').attr('transform',`translate(0,${height-margin.bottom})`).call(d3.axisBottom(x).ticks(5).tickFormat(()=>''));svg.append('g').attr('transform',`translate(${margin.left},0)`).call(d3.axisLeft(y).ticks(5).tickFormat(d=>`$${Number(d).toLocaleString()}`));
 const line=d3.line<number>().x((_,i)=>x(i)).y(d=>y(d)).curve(d3.curveMonotoneX);svg.append('path').datum(data).attr('fill','none').attr('stroke','#48d6a3').attr('stroke-width',2.5).attr('d',line);
 },[data]);return <svg ref={ref} className="chart" role="img" aria-label="Bitcoin live price line chart"/>;
}
