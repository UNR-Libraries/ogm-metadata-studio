import { Resource } from "../aardvark/model";

const hasText = (value: unknown): boolean => typeof value === "string" && value.trim() !== "";

/** True when the record has geometry  (bbox, geometry, centroid). */
export function hasLocation(resource: Resource): boolean {
    return hasText(resource.dcat_bbox) || hasText(resource.locn_geometry) || hasText(resource.dcat_centroid);
}
