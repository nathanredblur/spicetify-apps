import { z } from 'zod';
import { type WorkflowTrack } from '../../../types/workflow-track';
import { setAudioFeatures } from '../../../utils/track-utils';
import { BaseNodeDataSchema } from '../base-node-processor';
import { NodeProcessor } from '../node-processor';

export const FeatureVisualizationDataSchema = z
    .object({
        feature: z.enum([
            'acousticness',
            'danceability',
            'energy',
            'instrumentalness',
            'liveness',
            'loudness',
            'speechiness',
            'tempo',
            'valence',
        ]),
        /**
         * Histogram distribution data.
         * Array of values representing the height of each bar (normalized or count).
         */
        distribution: z.array(z.number()).optional(),
        /**
         * The min and max values of the feature in the dataset.
         * Used to map bin indices back to real values.
         */
        dataRange: z.tuple([z.number(), z.number()]).optional(),
        /**
         * Selected range for filtering [min, max].
         */
        filterRange: z.tuple([z.number(), z.number()]).optional(),
    })
    .merge(BaseNodeDataSchema)
    .strict();

export type FeatureVisualizationData = z.infer<
    typeof FeatureVisualizationDataSchema
>;

export const DEFAULT_FEATURE_VISUALIZATION_DATA: FeatureVisualizationData = {
    feature: 'tempo',
    isExecuting: undefined,
};

export class FeatureVisualizationProcessor extends NodeProcessor<FeatureVisualizationData> {
    protected override async getResultsInternal(
        inputByHandle: Record<string, WorkflowTrack[]>,
    ): Promise<WorkflowTrack[]> {
        const input = inputByHandle['source'] ?? [];

        const tracksMissingFeatures = input.filter(
            (track) => !track.audioFeatures,
        );

        if (tracksMissingFeatures.length > 0) {
            await setAudioFeatures(tracksMissingFeatures);
        }

        this.calculateAndSetDistribution(input);

        // Filter tracks if range is selected
        if (this.data.filterRange) {
            const [min, max] = this.data.filterRange;
            const feature = this.data.feature;
            
            const filteredInput = input.filter((track) => {
                 if (!track.audioFeatures) return false;
                 const val = track.audioFeatures[feature];
                 return val >= min && val <= max;
            });
            
            return Promise.resolve(filteredInput);
        }

        // Pass-through node if no filter
        return Promise.resolve(input);
    }

    private calculateAndSetDistribution(tracks: WorkflowTrack[]) {
        const feature = this.data.feature;
        const values: number[] = [];

        for (const track of tracks) {
            if (!track.audioFeatures) continue;

            const val = track.audioFeatures[feature];
            // Tempo and Loudness have different ranges than 0-1
            // We normalize them for the visualization if needed, or handle in binning
            values.push(val);
        }

        if (values.length === 0) {
            this.updateNodeData(this.currentNodeId, { distribution: [] });
            return;
        }

        // Create 10 bins
        const bins = new Array(10).fill(0);
        let min = 0;
        let max = 1;

        if (feature === 'tempo') {
            min = Math.min(...values);
            max = Math.max(...values);
        } else if (feature === 'loudness') {
             min = Math.min(...values);
             max = Math.max(...values);
        }

        // Ensure range to avoid division by zero
        if (max === min) {
             max = min + 1;
        }

        for (const val of values) {
            // Normalize to 0-1
            let normalized = (val - min) / (max - min);
            normalized = Math.max(0, Math.min(1, normalized)); // Clamp

            const binIndex = Math.min(Math.floor(normalized * 10), 9);
            bins[binIndex]++;
        }

        // Normalize bins for display height (0-1 relative to max bin)
        const maxBinCount = Math.max(...bins);
        const normalizedBins = maxBinCount > 0 ? bins.map(b => b / maxBinCount) : bins;

        this.updateNodeData(this.currentNodeId, { 
            distribution: normalizedBins,
            dataRange: [min, max],
        });
    }

    // Expose updateNodeData since it is protected in base class
    protected setDistribution(distribution: number[]) {
         this.updateNodeData(this.currentNodeId, { distribution });
    }
}
