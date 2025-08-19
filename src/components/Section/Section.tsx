import { appState } from '../../lib/states';
import { $cn } from '../../lib/utils';
import './Section.css';

function Section({ active, title, children }) {
	return (
		<div class={$cn(active && 'active-section', 'section')}>
			{!appState.value.isReleased && <h2 class="section-title">{title}</h2>}
			{children}
		</div>
	);
}

export default Section;
