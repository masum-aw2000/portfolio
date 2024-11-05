/* eslint-disable react/prop-types */
// component for entry on resume component
// static component; does not require state

/**
 *
 * @param  entryTitle for resume entry title.
 * @param  entryLocation for resume entry location.
 * @param  entryYear for resume entry year.
 * @param  entryDescription for resume entry description
 * @returns void
 */
const Entry = ({ entryTitle, entryLocation, entryYear, entryProject="", entryDescription }) => {
  return (
    <div className="entry-wrapper">
      <div className="entry-header">
        <div className="entry-title">{entryTitle}</div>
        <div className="entry-year">{entryYear}</div>
      </div>
      <div className="entry-location">{entryLocation}</div>
      <div className="entry-Project">{entryProject}</div>
      <div className="entry-description">{entryDescription}</div>
    </div>
  );
};

export default Entry;