import {describe,it,expect} from 'vitest';
import {calculateAnalytics} from '../lib/analytics';
describe('calculateAnalytics',()=>{
 it('calculates a rolling average',()=>{expect(calculateAnalytics([2,4,6],2).movingAverage).toEqual([2,3,5]);});
 it('returns extrema and count',()=>{expect(calculateAnalytics([5,1,9])).toMatchObject({min:1,max:9,count:3});});
 it('handles empty input',()=>{expect(calculateAnalytics([])).toMatchObject({min:0,max:0,count:0,movingAverage:[]});});
});
