import React, { useMemo, useState } from "react";
import { drizzleReactHooks } from "@drizzle/react-plugin";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import { tableStyles } from "./Styles.js";
import { formatDate } from "./common/FormattingUtils.js";
import { MAX_UINT_VAL } from "./common/Constants.js";

function ResolvedRequests() {
  const { drizzle, useCacheCall, useCacheEvents } = drizzleReactHooks.useDrizzle();
  const { web3 } = drizzle;

  const currentRoundId = useCacheCall("Voting", "getCurrentRoundId");

  const { account } = drizzleReactHooks.useDrizzleState(drizzleState => ({
    account: drizzleState.accounts[0]
  }));

  const [showAllResolvedRequests, setShowAllResolvedRequests] = useState(false);

  const resolvedEvents =
    useCacheEvents(
      "Voting",
      "PriceResolved",
      useMemo(() => {
        const indexRoundId = currentRoundId == null ? MAX_UINT_VAL : currentRoundId - 1;
        // If all resolved requests are being shown, don't filter by round id.
        return { filter: { resolutionRoundId: showAllResolvedRequests ? undefined : indexRoundId }, fromBlock: 0 };
      }, [currentRoundId, showAllResolvedRequests])
    ) || [];

  const revealedVoteEvents =
    useCacheEvents(
      "Voting",
      "VoteRevealed",
      useMemo(() => {
        const indexRoundId = currentRoundId == null ? MAX_UINT_VAL : currentRoundId - 1;
        // If all resolved requests are being shown, don't filter by round id.
        return {
          filter: { resolutionRoundId: showAllResolvedRequests ? undefined : indexRoundId, voter: account },
          fromBlock: 0
        };
      }, [currentRoundId, account, showAllResolvedRequests])
    ) || [];

  // Handler for when the user clicks the button to toggle showing all resolved requests.
  const clickShowAll = useMemo(
    () => () => {
      console.log("clicked!");
      setShowAllResolvedRequests(!showAllResolvedRequests);
    },
    [showAllResolvedRequests]
  );

  // TODO: add a resolved timestamp to the table so the sorting makes more sense to the user.
  // Sort the resolved requests such that they are organized from most recent to least recent round.
  const resolvedEventsSorted = resolvedEvents.sort((a, b) => {
    const aRoundId = web3.utils.toBN(a.returnValues.resolutionRoundId);
    const bRoundId = web3.utils.toBN(b.returnValues.resolutionRoundId);
    return bRoundId.cmp(aRoundId);
  });

  return (
    <div style={tableStyles.root}>
      <Typography variant="h6" component="h6">
        Resolved Requests
      </Typography>
      <Table style={{ marginBottom: "10px" }}>
        <TableHead>
          <TableRow>
            <TableCell style={tableStyles.tableHeaderCell}>Price Feed</TableCell>
            <TableCell style={tableStyles.tableHeaderCell}>Timestamp</TableCell>
            <TableCell style={tableStyles.tableHeaderCell}>Status</TableCell>
            <TableCell style={tableStyles.tableHeaderCell}>Your Vote</TableCell>
            <TableCell style={tableStyles.tableHeaderCell}>Correct Vote</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {resolvedEventsSorted.map((event, index) => {
            const resolutionData = event.returnValues;

            const revealEvent = revealedVoteEvents.find(
              event =>
                event.returnValues.identifier === resolutionData.identifier &&
                event.returnValues.time === resolutionData.time
            );

            const userVote = revealEvent ? drizzle.web3.utils.fromWei(revealEvent.returnValues.price) : "No Vote";

            return (
              <TableRow key={index}>
                <TableCell>{web3.utils.hexToUtf8(resolutionData.identifier)}</TableCell>
                <TableCell>{formatDate(resolutionData.time, web3)}</TableCell>
                <TableCell>Resolved</TableCell>
                <TableCell>{userVote}</TableCell>
                <TableCell>{web3.utils.fromWei(resolutionData.price)}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      <Button onClick={clickShowAll} variant="contained" color="primary">
        Show {showAllResolvedRequests ? "only recently" : "all"} resolved requests
      </Button>
    </div>
  );
}

export default ResolvedRequests;
