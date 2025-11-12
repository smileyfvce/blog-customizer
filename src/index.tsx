import { createRoot } from 'react-dom/client';
import { StrictMode, CSSProperties, useState } from 'react';
import clsx from 'clsx';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import {
	ArticleStateType,
	defaultArticleState,
} from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

const App = () => {
	// состояние страницы
	const [pageState, setPageState] = useState(defaultArticleState);
	// текущие настройки
	const {
		fontFamilyOption,
		fontColor,
		backgroundColor,
		contentWidth,
		fontSizeOption,
	} = pageState;
	// записываем настройки
	const handleSubmitSettings = (sets: ArticleStateType) => {
		setPageState(sets);
	};
	// сбрасываем до дефолтных
	const handleResetSettings = () => {
		setPageState(defaultArticleState);
	};

	return (
		<main
			className={clsx(styles.main)}
			style={
				{
					// убрал defaultArticleState
					'--font-family': fontFamilyOption.value,
					'--font-size': fontSizeOption.value,
					'--font-color': fontColor.value,
					'--container-width': contentWidth.value,
					'--bg-color': backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm
				confirmSettings={handleSubmitSettings}
				resetSettings={handleResetSettings}
			/>
			<Article />
		</main>
	);
};

root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
