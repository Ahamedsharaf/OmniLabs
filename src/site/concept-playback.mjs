/** Concept previews on the same page share one audio channel. */
export function pauseOtherConceptPreviews(current, previews) {
  for (const preview of previews) {
    if (preview !== current && !preview.paused) preview.pause();
  }
}
