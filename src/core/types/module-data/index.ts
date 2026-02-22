/** Classes */
import selectorClass from '../../classes/selector';
import optimizeClass from '../../classes/optimize';
import galleryClass from '../../classes/gallery';

/** Types */
import { TPageObject } from '../class-optimize';

type TDataText = {
	reverseSearch?: {
		[key: string]: string
	};
	settingsLabels?: {
		[key: string]: {
			text?: string;
			description?: string;
		}
	};
	menuLabels?: {
		[key: string]: {
			text?: string;
		}
	}
};

/** Minimal interface for the filter component */
interface IFilterComponent {
	toggle?: () => void;
	apply?: (value: string) => void;
}

/** Minimal interface for the settings component */
interface ISettingsComponent {
	available?: () => boolean;
	show?: () => void;
	close?: () => void;
}

/** Minimal interface for the gallery component */
interface IGalleryComponent {
	load: (index?: number) => void;
}

/** Minimal interface for the main component */
interface IMainComponent {
	menu?: {
		toggle?: (state?: boolean | null | EventTarget) => boolean;
		create?: () => HTMLElement;
	};
	sort?: { load?: () => void };
	overlay?: { hide?: (callback?: (...args: any) => void) => void };
	dates?: { load?: () => void; apply?: (offset: any, format?: boolean) => void };
	getTableItems?: () => Array<any>;
	sortTableColumn?: (target: HTMLElement) => void;
	bind?: () => void;
	unbind?: () => void;
}

type TDataComponents = {
	filter?: IFilterComponent;
	main?: IMainComponent;
	gallery?: IGalleryComponent;
	settings?: ISettingsComponent;
	bind?: {
		load?: () => void;
		unbind?: () => void;
	};
};

type TDataLayer = {
	gallery?: TPageObject;
	main?: TPageObject;
};

type TDataSets = {
	preview: {
		video?: null | object;
	};
	defaults: {
		topValues?: {
			size: string;
			files: string;
			directories: string;
		}
	};
	selection: object;
	selected: any,
	refresh?: boolean;
};

type TDataPreview = {
	volume?: number | null;
	isLoadable?: boolean;
	data?: any;
};

type TDataInstances = {
	selector?: selectorClass;
	gallery?: galleryClass;
	optimize?: {
		main?: {
			[key: string]: any;
		} | optimizeClass;
		gallery?: {
			[key: string]: any;
		} | optimizeClass;
	}
};

export type TDataCapsule = {
	text?: TDataText;
	components?: TDataComponents;
	layer?: TDataLayer;
	sets?: TDataSets;
	preview?: TDataPreview;
	instances?: TDataInstances;
	scrollLock?: boolean;
};
