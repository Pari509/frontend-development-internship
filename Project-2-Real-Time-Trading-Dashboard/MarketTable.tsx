'use client';
import {useMemo,useState} from 'react';
import {AgGridReact} from '@ag-grid-community/react';
import {ModuleRegistry} from '@ag-grid-community/core';
import {ClientSideRowModelModule} from '@ag-grid-community/client-side-row-model';
import type {ColDef} from '@ag-grid-community/core';
import type {Metric} from '@/lib/types';
import '@ag-grid-community/styles/ag-grid.css';
import '@ag-grid-community/styles/ag-theme-quartz.css';
ModuleRegistry.registerModules([ClientSideRowModelModule]);
export default function MarketTable({rows}:{rows:Metric[]}){
 const [filter,setFilter]=useState('');
 const columns=useMemo<ColDef<Metric>[]>(()=>[
  {field:'symbol',headerName:'Instrument',flex:1,minWidth:130,sortable:true},
  {field:'price',headerName:'Last price',flex:1,valueFormatter:p=>`$${Number(p.value).toLocaleString(undefined,{maximumFractionDigits:4})}`},
  {field:'change',headerName:'24h change',flex:1,valueFormatter:p=>`${Number(p.value).toFixed(3)}%`,cellClassRules:{positive:p=>p.value>=0,negative:p=>p.value<0}},
  {field:'volume',headerName:'Volume',flex:1,valueFormatter:p=>Number(p.value).toFixed(2)},
  {field:'timestamp',headerName:'Updated',flex:1,valueFormatter:p=>new Date(p.value).toLocaleTimeString()}
 ],[]);
 return <><input className="table-search" aria-label="Filter instruments" placeholder="Filter instruments…" value={filter} onChange={e=>setFilter(e.target.value)}/><div className="ag-theme-quartz-dark grid"><AgGridReact rowData={rows.filter(r=>r.symbol.toLowerCase().includes(filter.toLowerCase()))} columnDefs={columns} getRowId={p=>p.data.symbol} animateRows={false} rowHeight={48} headerHeight={44}/></div></>;
}
