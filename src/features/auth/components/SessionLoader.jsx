import Loader from '../../../components/common/Loader';

// Shown while the initial session-restore check (useCurrentAdmin) is in flight —
// kept as its own component so the auth feature owns its loading UI, even though
// it currently just wraps the shared Loader primitive.
const SessionLoader = () => <Loader />;

export default SessionLoader;
