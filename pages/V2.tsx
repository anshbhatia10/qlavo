import React from 'react';
import { HomeContent } from './Home';

/** Preview alias — renders the exact unified homepage with noindex. */
const V2: React.FC = () => <HomeContent metaPath="/v2" noindex />;
export default V2;
