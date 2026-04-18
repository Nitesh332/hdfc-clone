var template = {};

template.careerCurrentVacanciesItem = function templateCareerCurrentVacanciesItem(data) {
    return '' +
    '<div class="vacancy vacancy-item vacancy-item-'+data.count+'">'+
    '	<div class="vacancy-desc">' +
    '		<div class="job-info">' +
    '			<div class="job-title">' +
    '				' +data.title + 
        '			</div>' +
        '			<div class="place-requirement">' +
        '				<div class="job-location"><span class="place">'+data.altTitle +'</span>' +
        '				</div>' +
        '				<div class="job-requirement desk">'+data.ImageAltTitle +
        '				</div>' +
        '				<div class="job-requirement mob">' +
        '					' +(data.ImageAltTitle && data.ImageAltTitle.replace(/\|/g,"<br>"))+
        '				</div>' +
        '			</div>' +
        '		</div>' +
        '		<div class="action apply-desk"><a title="'+data.CallToActionText+'" href="'+data.CallToActionLink+'" class="apply-btn" target="_blank">'+data.CallToActionText +'</a>' +
        '		</div>' +
        '	</div>' +
        '	<div class="vacancy-content" style="display: none;">' +
        '		<div class="job-description">' +data.Description +
        '		</div>' +
        '		<div class="candidate-profile">' +data.AltDescription +
        '		</div>' +
        '		<div class="action apply-mob"><a title="'+data.CallToActionText+'" href="'+data.CallToActionLink+'" class="apply-btn" target="_blank">'+data.CallToActionText+'</a>' +
        '		</div>' +
        '	</div>' +
        '</div>';
    }
    export default template ;