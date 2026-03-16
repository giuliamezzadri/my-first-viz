import * as d3 from "d3";
import { useState } from "react";

const Barplot = ({ data }) => {
  const width = 500;
  const height = 500;

  const OPACITY = 0.5;

  const margin = { top: 20, right: 40, bottom: 20, left: 150 };

  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  const xScale = d3
    .scaleLinear()
    .domain([0, d3.max(data, (d) => d.students)])
    .range([0, innerWidth]);

  const yScale = d3
    .scaleBand()
    .domain(data.map((d) => d.country))
    .range([0, innerHeight])
    .padding(0.3);

  const [hoveredCountry, setHoveredCountry] = useState(null);

  return (
    <svg width={width} height={height}>
      <g transform={`translate(${margin.left},${margin.top})`}>
        {data.map((d) => (
          <g key={d.country}>
            <rect
              x={0}
              y={yScale(d.country)}
              width={xScale(d.students)}
              height={yScale.bandwidth()}
              fill="dodgerblue"
              rx={4}
              onMouseEnter={() => setHoveredCountry(d.country)}
              onMouseLeave={() => setHoveredCountry(null)}
              opacity={
                hoveredCountry === null
                  ? 1
                  : hoveredCountry === d.country
                    ? 1
                    : OPACITY
              }
            />

            <text
              x={-10}
              y={yScale(d.country) + yScale.bandwidth() / 2}
              textAnchor="end"
              alignmentBaseline="middle"
              fontFamily="Roboto, sans-serif"
              fontWeight="700"
              fontSize="15"
              opacity={
                hoveredCountry === null
                  ? 1
                  : hoveredCountry === d.country
                    ? 1
                    : OPACITY
              }
            >
              {d.country}
            </text>

            <text
              x={xScale(d.students) + 5}
              y={yScale(d.country) + yScale.bandwidth() / 2}
              alignmentBaseline="middle"
              fontFamily="Roboto, sans-serif"
              fontSize="15"
              opacity={
                hoveredCountry === null
                  ? 1
                  : hoveredCountry === d.country
                    ? 1
                    : OPACITY
              }
            >
              {d.students}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
};

export default Barplot;
