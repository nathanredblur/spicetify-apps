import { setAlbumData, setAudioFeatures } from 'custom-apps/playlist-maker/src/utils/track-utils';
import { z } from 'zod';
import { type WorkflowTrack } from '../../../types/workflow-track';
import { BaseNodeDataSchema } from '../base-node-processor';
import { NodeProcessor } from '../node-processor';

export const OrderByDataSchema = z
    .object({
        property: z.enum([
            'album',
            'artist',
            'name',
            'source',
            'duration',
            'acousticness',
            'danceability',
            'energy',
            'instrumentalness',
            'liveness',
            'loudness',
            'speechiness',
            'tempo',
            'valence',
            'key',
            'mode',
            'duration_ms',
            'time_signature',
            'releaseDate',
        ]),
        order: z.enum(['asc', 'desc']),
    })
    .merge(BaseNodeDataSchema)
    .strict();

export type OrderByData = z.infer<typeof OrderByDataSchema>;

export const DEFAULT_ORDER_BY_DATA: OrderByData = {
    property: 'name',
    order: 'asc',
    isExecuting: undefined,
};

const propertyGetter: Record<
    OrderByData['property'],
    (track: WorkflowTrack) => string | number | Date
> = {
    album: (track) => track.album.name,
    artist: (track) => track.artists.map((artist) => artist.name).join(', '),
    name: (track) => track.name,
    source: (track) => track.source,
    duration: (track) => track.duration,
    acousticness: (track) => track.audioFeatures?.acousticness ?? 0,
    danceability: (track) => track.audioFeatures?.danceability ?? 0,
    energy: (track) => track.audioFeatures?.energy ?? 0,
    instrumentalness: (track) => track.audioFeatures?.instrumentalness ?? 0,
    liveness: (track) => track.audioFeatures?.liveness ?? 0,
    loudness: (track) => track.audioFeatures?.loudness ?? 0,
    speechiness: (track) => track.audioFeatures?.speechiness ?? 0,
    tempo: (track) => track.audioFeatures?.tempo ?? 0,
    valence: (track) => track.audioFeatures?.valence ?? 0,
    key: (track) => track.audioFeatures?.key ?? 0,
    mode: (track) => track.audioFeatures?.mode ?? 0,
    duration_ms: (track) => track.audioFeatures?.duration_ms ?? 0,
    time_signature: (track) => track.audioFeatures?.time_signature ?? 0,
    releaseDate: (track) => track.albumData?.releaseDate ?? '',
};

export class SortProcessor extends NodeProcessor<OrderByData> {
    protected override async getResultsInternal(
        inputByHandle: Record<string, WorkflowTrack[]>,
    ): Promise<WorkflowTrack[]> {
        const input = inputByHandle['source'] ?? [];

        const { property, order } = this.data;

        // Fetch audio features if needed
        if (
            [
                'acousticness',
                'danceability',
                'energy',
                'instrumentalness',
                'liveness',
                'loudness',
                'speechiness',
                'tempo',
                'valence',
                'key',
                'mode',
                'duration_ms',
                'time_signature',
            ].includes(property)
        ) {
            const tracksMissingFeatures = input.filter(
                (track) => !track.audioFeatures,
            );
            if (tracksMissingFeatures.length > 0) {
                await setAudioFeatures(tracksMissingFeatures);
            }
        }

        // Fetch album data if needed
        if (property === 'releaseDate') {
            const tracksMissingAlbumData = input.filter(
                (track) => !track.albumData,
            );
            if (tracksMissingAlbumData.length > 0) {
                await setAlbumData(tracksMissingAlbumData);
            }
        }

        const result = input.toSorted((a, b) => {
            const aValue = this.getPropertyValue(a, property);
            const bValue = this.getPropertyValue(b, property);

            if (aValue < bValue) {
                return order === 'asc' ? -1 : 1;
            }

            if (aValue > bValue) {
                return order === 'asc' ? 1 : -1;
            }

            return 0;
        });

        return Promise.resolve(result);
    }

    // eslint-disable-next-line sonarjs/function-return-type
    private getPropertyValue(
        track: WorkflowTrack,
        property: OrderByData['property'],
    ): string | number | Date {
        return propertyGetter[property](track);
    }
}
