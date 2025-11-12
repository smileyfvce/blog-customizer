import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';

import styles from './ArticleParamsForm.module.scss';
import { useRef, useState } from 'react';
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
import { useOutsideClickClose } from 'src/ui/select/hooks/useOutsideClickClose';
import clsx from 'clsx';

interface IArticleParamsForm {
	confirmSettings: (sets: ArticleStateType) => void;
	resetSettings: () => void;
}

export const ArticleParamsForm = ({
	confirmSettings,
	resetSettings,
}: IArticleParamsForm) => {
	// состояния aside(открыть, закрыть)
	const [stateForm, setStateForm] = useState(false);
	// сохраняем настройки в settings для универсальности
	const [settings, setSettings] =
		useState<ArticleStateType>(defaultArticleState);
	// ref для кастомного хука (закрытие вне меню настроек)
	const formRef = useRef<HTMLDivElement>(null);
	// состояние формы настроек
	const {
		fontFamilyOption,
		fontColor,
		backgroundColor,
		contentWidth,
		fontSizeOption,
	} = settings;

	// открыть закрыть aside
	const toggleAside = () => {
		setStateForm(!stateForm);
	};
	// События (prev - копируем предыдущие настройки и записываем нужные)
	// пользователь выбирает шрифт (записываем)
	const changeFontFamily = (font: OptionType) => {
		setSettings((prev) => ({ ...prev, fontFamilyOption: font }));
	};
	// пользователь выбирает размер шрифта (записываем)
	const changeFontSize = (size: OptionType) => {
		setSettings((prev) => ({ ...prev, fontSizeOption: size }));
	};
	// пользователь выбирает цвет шрифта (записываем)
	const changeFontColor = (fontColor: OptionType) => {
		setSettings((prev) => ({ ...prev, fontColor: fontColor }));
	};
	// пользователь выбирает цвет фона (записываем)
	const changeBgColor = (bgColor: OptionType) => {
		setSettings((prev) => ({ ...prev, backgroundColor: bgColor }));
	};
	// пользователь выбирает ширину контента (записываем)
	const changeContentWidth = (width: OptionType) => {
		setSettings((prev) => ({ ...prev, contentWidth: width }));
	};
	// после нажатия на кнопку происходит сабмит и стили применяются
	const handleSubmit = (event: React.FormEvent) => {
		event.preventDefault();
		// передаём родителю настройки
		confirmSettings(settings);
	};
	// после нажатия на кнопку происходит сброс настроек и стили становятся по дефолту
	const handleReset = (event: React.FormEvent) => {
		event.preventDefault();
		// сброс до дефолтных настроек
		setSettings(defaultArticleState);
		// передаём родителю что сделали сброс
		resetSettings();
	};
	// закрытие кликом вне окна настроек
	useOutsideClickClose({
		isOpen: stateForm,
		rootRef: formRef,
		onChange: () => setStateForm(false),
	});

	return (
		<>
			<ArrowButton isOpen={stateForm} onClick={toggleAside} />
			<aside
				ref={formRef as React.RefObject<HTMLDivElement>}
				// переделал className с помощью clsx (открытие закрытие)
				className={clsx(styles.container, {
					[styles.container_open]: stateForm,
				})}>
				<form
					className={styles.form}
					// сабмит на форме, кнопка htmlType='submit' тригерит сабмит формы с настройками
					onReset={handleReset}
					onSubmit={handleSubmit}>
					<Text as='h2' size={31} weight={800} uppercase={true}>
						Задайте параметры
					</Text>
					<Select
						title='шрифт'
						options={fontFamilyOptions}
						selected={fontFamilyOption}
						onChange={changeFontFamily}
					/>
					<RadioGroup
						title='размер шрифта'
						name={fontSizeOption.title}
						options={fontSizeOptions}
						selected={fontSizeOption}
						onChange={changeFontSize}
					/>
					<Select
						title='цвет шрифта'
						options={fontColors}
						selected={fontColor}
						onChange={changeFontColor}
					/>

					<Separator />

					<Select
						title='цвет фона'
						options={backgroundColors}
						selected={backgroundColor}
						onChange={changeBgColor}
					/>
					<Select
						title='ширина контента'
						options={contentWidthArr}
						selected={contentWidth}
						onChange={changeContentWidth}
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
