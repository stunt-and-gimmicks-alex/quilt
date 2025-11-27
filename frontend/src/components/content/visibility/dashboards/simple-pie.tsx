"use client"

import { Chart, useChart } from "@chakra-ui/charts"
import { Cell, Pie, PieChart, Tooltip } from "recharts"


export const Simplepie = () => {
    const chart = useChart({
        data: [
            { name: "windows", value: 400, color: "quiltCharts.red" },
            { name: "mac", value: 300, color: "quiltCharts.orange" },
            { name: "linux", value: 300, color: "quiltCharts.yellow" },
            { name: "other", value: 200, color: "quiltCharts.green" },
        ],
    })

    return (
        <Chart.Root boxSize="200px" mx="auto" chart={chart}>
            <PieChart>
                <Tooltip
                    cursor={false}
                    animationDuration={100}
                    content={<Chart.Tooltip hideLabel />}
                />
                <Pie
                    isAnimationActive={false}
                    data={chart.data}
                    dataKey={chart.key("value")}
                    nameKey="name"
                    stroke="none"
                >
                    {chart.data.map((item) => (
                        <Cell key={item.name} fill={chart.color(item.color)} />
                    ))}
                </Pie>
            </PieChart>
        </Chart.Root>
    )
}
