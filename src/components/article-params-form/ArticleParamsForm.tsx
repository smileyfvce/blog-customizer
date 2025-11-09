import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';

import styles from './ArticleParamsForm.module.scss';
import { useState } from 'react';
import { Text } from 'src/ui/text';
import { Select } from 'src/ui/select';
import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
	OptionType,
} from 'src/constants/articleProps';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';

export const ArticleParamsForm = () => {
	// сохранение и изменение состояния aside(открыть,закрыть)
	const [stateAside, setStateAside] = useState(false);
	const [state, setState] = useState<ArticleStateType>(defaultArticleState);
	const toggleAside = () => {
		setStateAside(!stateAside);
	};
	const fontFamily = (font: OptionType) => {
		setState({ ...state, fontFamilyOption: font });
	};
	const fontSize = (size: OptionType) => {
		setState({ ...state, fontSizeOption: size });
	};

	const fontColor = (color: OptionType) => {
		setState({ ...state, fontColor: color });
	};

	const bgColor = (bgColor: OptionType) => {
		setState({ ...state, backgroundColor: bgColor });
	};

	const contentSize = (contentSize: OptionType) => {
		setState({ ...state, contentWidth: contentSize });
	};

	return (
		<>
			<ArrowButton isOpen={stateAside} onClick={toggleAside} />
			<aside
				className={`${styles.container} isOpen ? ${styles.container_open} `}>
				<form className={styles.form}>
					<Text as='h2' size={31} weight={800} uppercase={true}>
						Задайте параметры
					</Text>
					<Select
						title='шрифт'
						options={fontFamilyOptions}
						selected={state.fontFamilyOption}
						onChange={fontFamily}
					/>
					<RadioGroup
						title='размер шрифта'
						name={state.fontSizeOption.title}
						options={fontSizeOptions}
						selected={state.fontSizeOption}
						onChange={fontSize}
					/>
					<Select
						title='цвет шрифта'
						options={fontColors}
						selected={state.fontColor}
						onChange={fontColor}
					/>
					<Separator />
					<Select
						title='цвет фона'
						options={backgroundColors}
						selected={state.backgroundColor}
						onChange={bgColor}
					/>
					<Select
						title='ширина контента'
						options={contentWidthArr}
						selected={state.contentWidth}
						onChange={contentSize}
					/>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
