import { useCallback, useEffect, useRef, useState } from 'react';
import run, {
  hasSupport,
  permissionDescriptors,
} from '../../apis/permissions-api';
import { NotSupported } from '@/components/NotSupported';
import { Button } from '@/components/Button';

const permissionNames = Object.keys(permissionDescriptors);
const initialState: Record<string, string> = {};

permissionNames.forEach(value => {
  initialState[value] = 'unknown';
});

function PermissionsApi() {
  const [permissions, setPermissions] = useState(initialState);
  const isMounted = useRef<boolean>();

  const handleState = useCallback((name: string, state: string) => {
    if (isMounted.current) {
      setPermissions(prev => ({ ...prev, [name]: state }));
    }
  }, []);

  useEffect(() => {
    isMounted.current = true;

    return () => {
      isMounted.current = false;
    };
  }, []);

  const siteSettingsLink = `chrome://settings/content/siteDetails?site=${encodeURIComponent(
    location.origin
  )}`;

  if (!hasSupport) {
    return <NotSupported />;
  }

  return (
    <div className="tw-flex tw-flex-col tw-gap-8">
      <ol className="tw-list-decimal tw-list-inside">
        <li>
          Click on the &quot;Get status&quot; for any permission to see the
          current status
        </li>
        <li>
          If you want to test the permission eventlistener
          <ul className="tw-list-disc tw-list-inside tw-ml-4">
            <li>
              Copy the following link to open <b>Chrome Site settings</b> for
              this website in a new tab:
              <br />
              <code className="tw-font-mono tw-bg-gray-200 tw-py-1 tw-px-3 tw-rounded-md">
                {siteSettingsLink}
              </code>
            </li>
            <li>
              Change the state of the permission in <b>Site settings</b> and
              return to this tab
            </li>
            <li>
              You&apos;ll see a Popup window showing the new status, Click Ok to
              cancel the event
            </li>
          </ul>
        </li>
      </ol>
      <table className="tw-border tw-table-auto tw-border-collapse tw-w-full">
        <thead>
          <tr>
            <th className="tw-text-left tw-border tw-py-3 tw-px-4">
              Permission Name
            </th>
            <th className="tw-border tw-p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {permissionNames.map(name => {
            return (
              <tr key={name}>
                <td className="tw-capitalize tw-border tw-py-3 tw-px-4">
                  {name.replaceAll('-', ' ')}
                </td>
                <td className="tw-text-center tw-border">
                  {permissions[name] === 'unknown' ? (
                    <Button onClick={run.bind(null, name, handleState)}>
                      Get status
                    </Button>
                  ) : (
                    <Status value={permissions[name]} />
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Status(props: { value: string }) {
  const colorMap: Record<string, string> = {
    granted: 'lightgreen',
    prompt: 'orange',
    denied: 'tomato',
    unknown: 'gray',
  };

  return (
    <span
      className="tw-py-2 tw-px-4 tw-rounded-xl"
      style={{ backgroundColor: colorMap[props.value] }}
    >
      {props.value}
    </span>
  );
}

export default PermissionsApi;
