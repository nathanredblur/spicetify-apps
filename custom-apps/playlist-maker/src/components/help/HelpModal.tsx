import { TextComponent } from '@shared/components/ui/TextComponent/TextComponent';
import React, { type PropsWithChildren } from 'react';
import styles from './HelpModal.module.scss';

function Paragraph(props: Readonly<PropsWithChildren>): JSX.Element {
    return (
        <TextComponent
            elementType="p"
            semanticColor="textSubdued"
            fontSize="medium"
            paddingBottom="1rem"
        >
            {props.children}
        </TextComponent>
    );
}

function Strong(props: Readonly<PropsWithChildren>): JSX.Element {
    return (
        <TextComponent
            elementType="span"
            semanticColor="textBase"
            fontSize="medium"
        >
            {props.children}
        </TextComponent>
    );
}

export function HelpModal(): JSX.Element {
    return (
        <div className={styles['help-modal']}>
            <Paragraph>
                Drag and drop nodes from the side menu to create a workflow.
                <br />
                Move nodes in the editor by dragging them by their header.
            </Paragraph>

            <Paragraph>
                A workflow must have <Strong>at least one source node</Strong>,
                and <Strong>one result node</Strong>
                .
                <br />
                Connect the nodes together to create a workflow. Connections on
                the right of the nodes are <Strong>outputs</Strong>, and
                connections on the left are <Strong>inputs</Strong>
                .
                <br />
                Nodes can accept <Strong>multiple connections</Strong> on their
                input side.
            </Paragraph>

            <Paragraph>
                Select a node by clicking on it. The selected node will be
                highlighted.
                <br />
                To select multiple nodes, hold down the <kbd>Control</kbd> key
                while clicking on the nodes.
                <br />
                Selected nodes can be moved together by dragging any of them.
                <br />
                Selected nodes can be <Strong>deleted</Strong> by selecting it
                and pressing the <kbd>Backspace</kbd> key.
            </Paragraph>

            <Paragraph>
                Hover over the node names in the menu to see a description of
                the node.
            </Paragraph>

            <Paragraph>
                When the workflow is done, click the{' '}
                <Strong>&quot;Execute&quot;</Strong> button to run the workflow.
                <br />
                The results will be displayed in the{' '}
                <Strong>&quot;Result&quot; tab</Strong>
                .
                <br />
                You can then either play the tracks directly or save the result
                to a playlist.
            </Paragraph>

            <Paragraph>
                You can <Strong>save</Strong> and <Strong>load</Strong>{' '}
                workflows using the buttons in the top center of the editor.
            </Paragraph>

            <Paragraph>
                <Strong>Audio Features</Strong>
                <br />
                The app supports sorting and visualizing tracks based on their audio features such as:
                <br />
                <ul className="list-disc pl-5">
                    <li><Strong>BPM (Tempo):</Strong> The overall estimated tempo of a track in beats per minute.</li>
                    <li><Strong>Energy:</Strong> A measure from 0.0 to 1.0 and represents a perceptual measure of intensity and activity.</li>
                    <li><Strong>Danceability:</Strong> Describes how suitable a track is for dancing based on a combination of musical elements.</li>
                    <li><Strong>Valence:</Strong> A measure from 0.0 to 1.0 describing the musical positiveness conveyed by a track.</li>
                    <li><Strong>Acousticness:</Strong> A measure from 0.0 to 1.0 representing the likelihood that the track is acoustic.</li>
                    <li><Strong>Instrumentalness:</Strong> A measure from 0.0 to 1.0 representing the likelihood that the track contains no vocals.</li>
                    <li><Strong>Liveness:</Strong> A measure from 0.0 to 1.0 representing the presence of live music.</li>
                    <li><Strong>Loudness:</Strong> The overall loudness of a track in decibels (dB).</li>
                    <li><Strong>Speechiness:</Strong> A measure from 0.0 to 1.0 representing the presence of spoken words.</li>
                    <li><Strong>Key:</Strong> The key the track is in.</li>
                    <li><Strong>Mode:</Strong> The mode of the track (major or minor).</li>
                    <li><Strong>Duration:</Strong> The duration of the track in milliseconds.</li>
                    <li><Strong>Time Signature:</Strong> The time signature of the track.</li>
                    <li><Strong>Release Date:</Strong> The release date of the track.</li>
                </ul>
                <br />
                For more details, visit the <a href="https://developer.spotify.com/documentation/web-api/reference/get-audio-features" target="_blank" rel="noreferrer" style={{color: 'var(--spice-text)', textDecoration: 'underline'}}>Spotify Audio Features documentation</a>.
            </Paragraph>
        </div>
    );
}
