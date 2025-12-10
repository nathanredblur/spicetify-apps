import type { Item } from '@shared/components/inputs/Select/Select';
import { useNodeForm } from 'custom-apps/playlist-maker/src/hooks/use-node-form';
import {
    FeatureVisualizationDataSchema,
    type FeatureVisualizationData,
} from 'custom-apps/playlist-maker/src/models/processors/visualization/feature-visualization-processor';
import { getDefaultValueForNodeType } from 'custom-apps/playlist-maker/src/utils/node-utils';
import React from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import { Bar, BarChart, Brush, ResponsiveContainer, Tooltip } from 'recharts';
import { SelectController } from '../../inputs/SelectController';
import { Node } from '../shared/Node';
import { NodeContent } from '../shared/NodeContent';
import { NodeField } from '../shared/NodeField';
import { ProcessingNodeHeader } from '../shared/NodeHeader';
import { NodeTitle } from '../shared/NodeTitle';

const featureItems: Item<FeatureVisualizationData['feature']>[] = [
    { value: 'tempo', label: 'Tempo (BPM)' },
    { value: 'energy', label: 'Energy' },
    { value: 'danceability', label: 'Danceability' },
    { value: 'valence', label: 'Valence (Positivity)' },
    { value: 'acousticness', label: 'Acousticness' },
    { value: 'instrumentalness', label: 'Instrumentalness' },
    { value: 'liveness', label: 'Liveness' },
    { value: 'loudness', label: 'Loudness (dB)' },
    { value: 'speechiness', label: 'Speechiness' },
];

export function FeatureVisualizationNode(
    props: Readonly<NodeProps<FeatureVisualizationData>>,
): JSX.Element {
    const { errors, control, updateNodeField } =
        useNodeForm<FeatureVisualizationData>(
            props.id,
            props.data,
            getDefaultValueForNodeType('featureVisualization'),
            FeatureVisualizationDataSchema,
        );

    // TODO: We need access to the processed tracks to render the chart.
    // Since the node data itself doesn't contain the results (only configuration),
    // and NodeProcessor returns results, we might need a way to pass data back or
    // use a store that holds the results for each node logic run.
    // For now, let's assume we can't visualize real-time without execution results.
    // However, the prompt asked to "paint the input".
    // If this node is "executing", it should have access to input.
    // But ReactFlow nodes are UI.
    //
    // The previous architecture seems to separate UI (Node) from Logic (Processor).
    // The processor returns tracks.
    // If we want to visualize, we might need to store the last result in the node data
    // OR have the processor update a store that the UI reads.

    return (
        <Node
            isExecuting={props.data.isExecuting}
            isSelected={props.selected}
            classname="w-80"
        >
            <ProcessingNodeHeader />
            <NodeContent>
                <NodeTitle title="Feature Visualization" />

                <NodeField label="Feature" error={errors.feature}>
                    <SelectController
                        label="Feature to visualize"
                        name="feature"
                        control={control}
                        items={featureItems}
                        onChange={(value) => {
                            updateNodeField({
                                feature: value,
                            });
                        }}
                    />
                </NodeField>

                <div className="mt-4 flex h-48 w-full items-end justify-between gap-1 rounded bg-gray-800 p-2">
                    {props.data.distribution &&
                    props.data.distribution.length > 0 ? (
                        <>
                            {/* @ts-expect-error - Recharts React type incompatibility */}
                            <ResponsiveContainer width="100%" height="100%">
                                {/* @ts-expect-error - Recharts React type incompatibility */}
                                <BarChart
                                    data={props.data.distribution.map(
                                        (val: number, idx: number) => ({
                                            name: idx,
                                            value: val,
                                        }),
                                    )}
                                >
                                    {/* @ts-expect-error - Recharts React type incompatibility */}
                                    <Tooltip
                                        cursor={{
                                            fill: 'var(--spice-button-disabled)',
                                            opacity: 0.2,
                                        }}
                                        contentStyle={{
                                            backgroundColor: 'var(--spice-card)',
                                            border: 'none',
                                            borderRadius: '4px',
                                            color: 'var(--spice-text)',
                                        }}
                                    />
                                    {/* @ts-expect-error - Recharts React type incompatibility */}
                                    <Bar
                                        dataKey="value"
                                        fill="var(--spice-button)"
                                        radius={[2, 2, 0, 0]}
                                        isAnimationActive={false}
                                    />
                                    {/* @ts-expect-error - Recharts React type incompatibility */}
                                    <Brush
                                        dataKey="name"
                                        height={20}
                                        stroke="var(--spice-subtext)"
                                        fill="var(--spice-card)"
                                        onChange={(range: { startIndex?: number; endIndex?: number }) => {
                                            if (
                                                range.startIndex !== undefined &&
                                                range.endIndex !== undefined &&
                                                props.data.dataRange
                                            ) {
                                                const [min, max] = props.data.dataRange;
                                                const step = (max - min) / 10;
                                                
                                                // Map bin index to real value range
                                                const filterMin = min + (range.startIndex * step);
                                                const filterMax = min + ((range.endIndex + 1) * step);

                                                updateNodeField({
                                                    filterRange: [filterMin, filterMax],
                                                });
                                            }
                                        }}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </>
                    ) : (
                        <div className="flex h-full w-full items-center justify-center">
                            <span className="text-center text-xs text-gray-400">
                                Run workflow to see data
                            </span>
                        </div>
                    )}
                </div>
            </NodeContent>

            <Handle
                type="target"
                position={Position.Left}
                style={{ top: '42px' }}
            />
            <Handle
                type="source"
                position={Position.Right}
                style={{ top: '42px' }}
            />
        </Node>
    );
}
