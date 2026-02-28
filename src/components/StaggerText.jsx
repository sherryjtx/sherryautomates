import { Children, cloneElement, isValidElement } from 'react';

/**
 * StaggerText — wraps each character in a heading into individual spans
 * with staggered animation delays for a wave-lift hover effect.
 * 
 * Usage: <StaggerText><h2>Your Heading</h2></StaggerText>
 * Or wrap the text content directly inside any element.
 */

let globalIndex = 0;

function splitTextToSpans(children) {
    const result = [];

    Children.forEach(children, (child) => {
        if (typeof child === 'string') {
            // Split each character into its own span
            for (let i = 0; i < child.length; i++) {
                const char = child[i];
                result.push(
                    <span
                        key={`char-${globalIndex}`}
                        className="stagger-letter"
                        style={{ '--i': globalIndex }}
                    >
                        {char === ' ' ? '\u00A0' : char}
                    </span>
                );
                globalIndex++;
            }
        } else if (isValidElement(child)) {
            // For elements like <span>, <br>, etc., recursively process their children
            if (child.type === 'br') {
                result.push(child);
                // Don't increment globalIndex for br, but reset line flow
            } else {
                // Clone the element but replace its children with split text
                const processedChildren = splitTextToSpans(child.props.children);
                result.push(
                    cloneElement(child, { key: `el-${globalIndex}` }, ...processedChildren)
                );
            }
        } else {
            result.push(child);
        }
    });

    return result;
}

export default function StaggerText({ children }) {
    // Reset the global index for each render of a StaggerText component
    globalIndex = 0;
    const processed = splitTextToSpans(children);

    return <>{processed}</>;
}
